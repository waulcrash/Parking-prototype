package com.example.backend.service;

import com.example.backend.dto.*;
import com.example.backend.entity.ParkingSession;
import com.example.backend.entity.ParkingSpot;
import com.example.backend.exception.BusinessException;
import com.example.backend.exception.NotFoundException;
import com.example.backend.repository.ParkingSessionRepository;
import com.example.backend.repository.ParkingSpotRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.messaging.simp.SimpMessagingTemplate;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.security.SecureRandom;
import java.time.Duration;
import java.time.LocalDateTime;
import java.util.List;

@Service
@RequiredArgsConstructor
public class ParkingSessionService {

    private final ParkingSessionRepository sessionRepository;
    private final ParkingSpotRepository spotRepository;
    private final SimpMessagingTemplate messagingTemplate;

    @Value("${parking.hourly-rate:100}")
    private BigDecimal hourlyRate;

    private static final String CHARS = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
    private static final SecureRandom RANDOM = new SecureRandom();

    // ===== БРОНИРОВАНИЕ =====
    @Transactional
    public TicketDto bookSpot(BookingRequest request) {
        ParkingSpot spot = spotRepository.findById(request.spotId())
                .orElseThrow(() -> new NotFoundException("Место с id=" + request.spotId() + " не найдено"));

        if (!"FREE".equals(spot.getStatus())) {
            throw new BusinessException("Место " + spot.getSpotNumber() + " недоступно (статус: " + spot.getStatus() + ")");
        }

        if (sessionRepository.existsBySpotIdAndStatus(spot.getId(), "ACTIVE")) {
            throw new BusinessException("На месте " + spot.getSpotNumber() + " уже есть активная сессия");
        }

        String ticketCode = generateTicketCode();

        ParkingSession session = ParkingSession.builder()
                .ticketCode(ticketCode)
                .spot(spot)
                .ownerName(request.ownerName())
                .phone(request.phone())
                .email(request.email())
                .vehicleModel(request.vehicleModel())
                .licensePlate(request.licensePlate())
                .entryTime(LocalDateTime.now())
                .status("ACTIVE")
                .build();

        sessionRepository.save(session);

        spot.setStatus("OCCUPIED");
        spotRepository.save(spot);

        messagingTemplate.convertAndSend("/topic/spots",
                new SpotEventDto(spot.getId(), spot.getSpotNumber(), spot.getStatus(), "BOOKED"));

        return new TicketDto(ticketCode, spot.getSpotNumber(),
                session.getEntryTime(), session.getOwnerName(), session.getLicensePlate());
    }

    // ===== ВЫЕЗД ПО ТАЛОНУ =====
    @Transactional
    public SessionResultDto closeByTicket(String ticketCode) {
        ParkingSession session = sessionRepository
                .findByTicketCodeAndStatus(ticketCode, "ACTIVE")
                .orElseThrow(() -> new NotFoundException("Активная сессия с талоном " + ticketCode + " не найдена"));

        return finishSession(session);
    }

    // ===== ПРИНУДИТЕЛЬНОЕ ЗАКРЫТИЕ (АДМИН) =====
    @Transactional
    public SessionResultDto forceClose(String ticketCode) {
        ParkingSession session = sessionRepository
                .findByTicketCodeAndStatus(ticketCode, "ACTIVE")
                .orElseThrow(() -> new NotFoundException("Активная сессия с талоном " + ticketCode + " не найдена"));

        return finishSession(session);
    }

    // ===== АКТИВНЫЕ СЕССИИ (АДМИН) =====
    @Transactional(readOnly = true)
    public List<ActiveSessionDto> getActiveSessions() {
        return sessionRepository.findAllByStatus("ACTIVE").stream()
                .map(s -> new ActiveSessionDto(
                        s.getId(),
                        s.getTicketCode(),
                        s.getSpot().getSpotNumber(),
                        s.getOwnerName(),
                        s.getPhone(),
                        s.getEmail(),
                        s.getVehicleModel(),
                        s.getLicensePlate(),
                        s.getEntryTime()
                ))
                .toList();
    }

    // ===== ЗАВЕРШЕНИЕ СЕССИИ =====
    private SessionResultDto finishSession(ParkingSession session) {
        LocalDateTime exitTime = LocalDateTime.now();
        session.setExitTime(exitTime);
        session.setStatus("COMPLETED");

        long minutes = Duration.between(session.getEntryTime(), exitTime).toMinutes();
        long hours = Math.max(1, (long) Math.ceil(minutes / 60.0));
        BigDecimal total = hourlyRate.multiply(BigDecimal.valueOf(hours));
        session.setTotalCost(total);

        sessionRepository.save(session);

        ParkingSpot spot = session.getSpot();
        spot.setStatus("FREE");
        spotRepository.save(spot);

        messagingTemplate.convertAndSend("/topic/spots",
                new SpotEventDto(spot.getId(), spot.getSpotNumber(), spot.getStatus(), "RELEASED"));

        return new SessionResultDto(
                session.getTicketCode(),
                spot.getSpotNumber(),
                session.getEntryTime(),
                exitTime,
                hours,
                total
        );
    }

    private String generateTicketCode() {
        StringBuilder sb = new StringBuilder("P-");
        for (int i = 0; i < 5; i++) {
            sb.append(CHARS.charAt(RANDOM.nextInt(CHARS.length())));
        }
        String code = sb.toString();
        if (sessionRepository.findByTicketCodeAndStatus(code, "ACTIVE").isPresent()) {
            return generateTicketCode();
        }
        return code;
    }
}