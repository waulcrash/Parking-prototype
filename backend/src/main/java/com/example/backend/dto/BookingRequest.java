package com.example.backend.dto;


import io.swagger.v3.oas.annotations.media.Schema;
import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;

@Schema(description = "Запрос на бронирование места")
public record BookingRequest(
        @Schema(example = "3") @NotNull Long spotId,
        @Schema(example = "Иванов Иван Иванович") @NotBlank String ownerName,
        @Schema(example = "+79991234567") @NotBlank String phone,
        @Schema(example = "ivan@example.com") @Email String email,
        @Schema(example = "Toyota Camry") String vehicleModel,
        @Schema(example = "A123BC77") @NotBlank String licensePlate
) {}