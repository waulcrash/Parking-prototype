package com.example.backend.controller;

import com.example.backend.dto.*;
import com.example.backend.service.ParkingSessionService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/sessions")
@RequiredArgsConstructor
@Tag(name = "Сессии (публичный)", description = "Бронирование и выезд")
public class SessionController {

    private final ParkingSessionService sessionService;

    @PostMapping
    @Operation(summary = "Забронировать место — получить талон")
    public TicketDto book(@Valid @RequestBody BookingRequest request) {
        return sessionService.bookSpot(request);
    }

    @PostMapping("/exit")
    @Operation(summary = "Выехать по коду талона")
    public SessionResultDto exit(@Valid @RequestBody ExitRequest request) {
        return sessionService.closeByTicket(request.ticketCode());
    }
}