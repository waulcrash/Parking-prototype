package com.example.backend.repository;

import com.example.backend.entity.ParkingSession;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;

public interface ParkingSessionRepository extends JpaRepository<ParkingSession, Long> {
    Optional<ParkingSession> findByTicketCodeAndStatus(String ticketCode, String status);
    List<ParkingSession> findAllByStatus(String status);
    boolean existsBySpotIdAndStatus(Long spotId, String status);
}