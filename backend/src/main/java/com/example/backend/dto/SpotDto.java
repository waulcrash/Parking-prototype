package com.example.backend.dto;


import io.swagger.v3.oas.annotations.media.Schema;

@Schema(description = "Парковочное место")
public record SpotDto(
        @Schema(example = "1") Long id,
        @Schema(example = "A-1") String spotNumber,
        @Schema(example = "FREE", description = "FREE / OCCUPIED / MAINTENANCE") String status
) {}