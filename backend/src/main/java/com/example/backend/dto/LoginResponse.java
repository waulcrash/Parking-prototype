package com.example.backend.dto;

import io.swagger.v3.oas.annotations.media.Schema;

@Schema(description = "Ответ при успешном входе")
public record LoginResponse(
        @Schema(example = "admin") String login,
        @Schema(example = "ADMIN") String role,
        @Schema(example = "true") boolean success
) {}