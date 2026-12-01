package com.example.backend.dto;

import io.swagger.v3.oas.annotations.media.Schema;

@Schema(description = "Событие изменения места (WebSocket)")
public record SpotEventDto(
        Long id,
        String spotNumber,
        String status,
        String eventType // BOOKED, RELEASED, MAINTENANCE
) {}