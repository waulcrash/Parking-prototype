package com.example.backend.dto;

import io.swagger.v3.oas.annotations.media.Schema;
import java.time.LocalDateTime;

@Schema(description = "Талон парковки")
public record TicketDto(
        @Schema(example = "P-7F3A2") String ticketCode,
        @Schema(example = "A-3") String spotNumber,
        @Schema(example = "2025-01-15T10:30:00") LocalDateTime entryTime,
        @Schema(example = "Иванов Иван Иванович") String ownerName,
        @Schema(example = "A123BC77") String licensePlate
) {}