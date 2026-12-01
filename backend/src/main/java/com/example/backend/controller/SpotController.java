package com.example.backend.controller;

import com.example.backend.dto.SpotDto;
import com.example.backend.service.ParkingSpotService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequestMapping("/api/spots")
@RequiredArgsConstructor
@Tag(name = "Места (публичный)", description = "Просмотр парковочных мест")
public class SpotController {

    private final ParkingSpotService spotService;

    @GetMapping
    @Operation(summary = "Получить все парковочные места")
    public List<SpotDto> getAllSpots() {
        return spotService.getAllSpots();
    }
}