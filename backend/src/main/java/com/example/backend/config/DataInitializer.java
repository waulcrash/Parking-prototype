package com.example.backend.config;


import com.example.backend.entity.ParkingSpot;
import com.example.backend.entity.User;
import com.example.backend.repository.ParkingSpotRepository;
import com.example.backend.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;

import java.util.stream.IntStream;

@Component
@RequiredArgsConstructor
public class DataInitializer implements CommandLineRunner {

    private final UserRepository userRepository;
    private final ParkingSpotRepository spotRepository;
    private final PasswordEncoder passwordEncoder;

    @Override
    public void run(String... args) {
        // 1. Создаем админа, если нет
        if (userRepository.findByLogin("admin").isEmpty()) {
            userRepository.save(User.builder()
                    .login("admin")
                    .password(passwordEncoder.encode("admin"))
                    .role("ADMIN")
                    .build());
            System.out.println(">>> Создан админ: admin / admin");
        }

        // 2. Создаем 20 парковочных мест, если пусто
        if (spotRepository.count() == 0) {
            IntStream.rangeClosed(1, 20).forEach(i -> {
                spotRepository.save(ParkingSpot.builder()
                        .spotNumber("A-" + i)
                        .status("FREE")
                        .build());
            });
            System.out.println(">>> Создано 20 парковочных мест");
        }
    }
}