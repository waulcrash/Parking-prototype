package com.example.backend.controller;

import com.example.backend.dto.SpotDto;
import com.example.backend.dto.UpdateSpotStatusRequest;
import com.example.backend.service.ParkingSpotService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/admin/spots")
@RequiredArgsConstructor
@Tag(name = "Места (админ)", description = "Управление парковочными местами")
public class AdminSpotController {

    private final ParkingSpotService spotService;

    @PatchMapping("/{id}/status")
    @Operation(summary = "Сменить статус места (FREE / MAINTENANCE)")
    public SpotDto updateStatus(@PathVariable Long id,
                                @Valid @RequestBody UpdateSpotStatusRequest request) {
        return spotService.updateStatus(id, request.status());
    }
}