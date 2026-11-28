package com.example.backend.dto;

import io.swagger.v3.oas.annotations.media.Schema;
import jakarta.validation.constraints.NotBlank;

@Schema(description = "Запрос на выезд по коду талона")
public record ExitRequest(
        @Schema(example = "P-7F3A2") @NotBlank String ticketCode
) {}