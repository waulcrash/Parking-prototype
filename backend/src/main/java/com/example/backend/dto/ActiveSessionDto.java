package com.example.backend.dto;

import io.swagger.v3.oas.annotations.media.Schema;
import java.time.LocalDateTime;

@Schema(description = "Активная сессия парковки")
public record ActiveSessionDto(
        Long id,
        String ticketCode,
        String spotNumber,
        String ownerName,
        String phone,
        String email,
        String vehicleModel,
        String licensePlate,
        LocalDateTime entryTime
) {}