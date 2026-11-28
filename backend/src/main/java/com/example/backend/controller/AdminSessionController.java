package com.example.backend.controller;

import com.example.backend.dto.ActiveSessionDto;
import com.example.backend.dto.SessionResultDto;
import com.example.backend.service.ParkingSessionService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/admin/sessions")
@RequiredArgsConstructor
@Tag(name = "Сессии (админ)", description = "Управление сессиями")
public class AdminSessionController {

    private final ParkingSessionService sessionService;

    @GetMapping("/active")
    @Operation(summary = "Список активных сессий")
    public List<ActiveSessionDto> active() {
        return sessionService.getActiveSessions();
    }

    @PostMapping("/{ticketCode}/force-close")
    @Operation(summary = "Принудительно закрыть сессию по талону")
    public SessionResultDto forceClose(@PathVariable String ticketCode) {
        return sessionService.forceClose(ticketCode);
    }
}