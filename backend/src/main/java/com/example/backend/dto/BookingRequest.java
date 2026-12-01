package com.example.backend.dto;

import io.swagger.v3.oas.annotations.media.Schema;
import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Pattern;
import jakarta.validation.constraints.Size;

@Schema(description = "Запрос на бронирование места")
public record BookingRequest(

        @Schema(example = "3")
        @NotNull(message = "Место обязательно")
        Long spotId,

        @Schema(example = "Иванов Иван Иванович")
        @NotBlank(message = "ФИО обязательно")
        @Size(min = 2, max = 100, message = "ФИО должно быть от 2 до 100 символов")
        @Pattern(
                regexp = "^[А-ЯЁа-яёA-Za-z][А-ЯЁа-яёA-Za-z\\s\\-']*$",
                message = "ФИО может содержать только буквы, пробел, дефис и апостроф"
        )
        String ownerName,

        @Schema(example = "+79991234567")
        @NotBlank(message = "Телефон обязателен")
        @Pattern(
                regexp = "^\\+?[0-9]{10,15}$",
                message = "Телефон должен содержать 10–15 цифр, можно с ведущим +"
        )
        String phone,

        @Schema(example = "ivan@example.com")
        @Email(message = "Некорректный email")
        @Size(max = 100, message = "Email слишком длинный")
        String email,

        @Schema(example = "Toyota Camry")
        @Size(max = 100, message = "Марка авто слишком длинная")
        String vehicleModel,

        @Schema(example = "A123BC77")
        @NotBlank(message = "Госномер обязателен")
        @Pattern(
                regexp = "^[A-ZА-Я]{1,3}[0-9]{3,4}[A-ZА-Я]{2,3}[0-9]{2,3}$",
                message = "Госномер в формате A123BC77 (латиница или кириллица)"
        )
        String licensePlate
) {}