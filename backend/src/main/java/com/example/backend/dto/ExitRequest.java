package com.example.backend.dto;

import io.swagger.v3.oas.annotations.media.Schema;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Pattern;

@Schema(description = "Запрос на выезд по коду талона")
public record ExitRequest(
        @Schema(example = "P-7F3A2")
        @NotBlank(message = "Код талона обязателен")
        @Pattern(regexp = "^P-[A-Z0-9]{5}$", message = "Код талона в формате P-XXXXX")
        String ticketCode
) {}