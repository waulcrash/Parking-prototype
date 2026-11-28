package com.example.backend.service;

import com.example.backend.dto.SpotDto;
import com.example.backend.dto.SpotEventDto;
import com.example.backend.entity.ParkingSpot;
import com.example.backend.exception.NotFoundException;
import com.example.backend.repository.ParkingSpotRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.messaging.simp.SimpMessagingTemplate;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
@RequiredArgsConstructor
public class ParkingSpotService {

    private final ParkingSpotRepository spotRepository;
    private final SimpMessagingTemplate messagingTemplate;

    @Transactional(readOnly = true)
    public List<SpotDto> getAllSpots() {
        return spotRepository.findAll().stream()
                .map(this::toDto)
                .toList();
    }

    @Transactional
    public SpotDto updateStatus(Long id, String status) {
        ParkingSpot spot = spotRepository.findById(id)
                .orElseThrow(() -> new NotFoundException("Место с id=" + id + " не найдено"));
        spot.setStatus(status);
        SpotDto dto = toDto(spotRepository.save(spot));

        String eventType = "MAINTENANCE".equals(status) ? "MAINTENANCE" : "RELEASED";
        messagingTemplate.convertAndSend("/topic/spots",
                new SpotEventDto(dto.id(), dto.spotNumber(), dto.status(), eventType));

        return dto;
    }

    private SpotDto toDto(ParkingSpot spot) {
        return new SpotDto(spot.getId(), spot.getSpotNumber(), spot.getStatus());
    }
}