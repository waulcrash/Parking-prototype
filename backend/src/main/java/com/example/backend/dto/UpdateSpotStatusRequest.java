package com.example.backend.dto;


import io.swagger.v3.oas.annotations.media.Schema;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Pattern;

@Schema(description = "Запрос на смену статуса места")
public record UpdateSpotStatusRequest(
        @Schema(example = "MAINTENANCE", description = "FREE / MAINTENANCE")
        @NotBlank
        @Pattern(regexp = "FREE|MAINTENANCE", message = "Допустимо только FREE или MAINTENANCE")
        String status
) {}