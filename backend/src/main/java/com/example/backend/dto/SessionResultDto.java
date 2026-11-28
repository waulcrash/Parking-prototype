package com.example.backend.dto;

import io.swagger.v3.oas.annotations.media.Schema;
import java.math.BigDecimal;
import java.time.LocalDateTime;

@Schema(description = "Результат завершения сессии")
public record SessionResultDto(
        @Schema(example = "P-7F3A2") String ticketCode,
        @Schema(example = "A-3") String spotNumber,
        @Schema(example = "2025-01-15T10:30:00") LocalDateTime entryTime,
        @Schema(example = "2025-01-15T13:15:00") LocalDateTime exitTime,
        @Schema(example = "3") long hours,
        @Schema(example = "300.00") BigDecimal totalCost
) {}