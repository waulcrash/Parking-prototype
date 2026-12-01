package com.example.backend.service;

import com.example.backend.dto.LoginRequest;
import com.example.backend.dto.LoginResponse;
import com.example.backend.entity.User;
import com.example.backend.exception.BusinessException;
import com.example.backend.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@RequiredArgsConstructor
public class AuthService {

    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;

    @Transactional(readOnly = true)
    public LoginResponse login(LoginRequest request) {
        User user = userRepository.findByLogin(request.login())
                .orElseThrow(() -> new BusinessException("Неверный логин или пароль"));

        if (!passwordEncoder.matches(request.password(), user.getPassword())) {
            throw new BusinessException("Неверный логин или пароль");
        }

        if (!"ADMIN".equals(user.getRole())) {
            throw new BusinessException("Доступ только для администратора");
        }

        return new LoginResponse(user.getLogin(), user.getRole(), true);
    }
}