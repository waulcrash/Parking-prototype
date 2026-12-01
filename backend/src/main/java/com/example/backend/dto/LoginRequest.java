package com.example.backend.dto;

import io.swagger.v3.oas.annotations.media.Schema;
import jakarta.validation.constraints.NotBlank;

@Schema(description = "Запрос на вход администратора")
public record LoginRequest(
        @Schema(example = "admin") @NotBlank String login,
        @Schema(example = "admin") @NotBlank String password
) {}