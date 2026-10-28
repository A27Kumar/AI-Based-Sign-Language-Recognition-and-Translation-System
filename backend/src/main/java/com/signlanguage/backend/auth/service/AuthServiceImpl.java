package com.signlanguage.backend.auth.service;

import com.signlanguage.backend.auth.dto.AuthenticationResponse;
import com.signlanguage.backend.auth.dto.LoginRequest;
import com.signlanguage.backend.auth.dto.RegisterRequest;
import com.signlanguage.backend.auth.security.JwtService;
import com.signlanguage.backend.common.constants.AppConstants;
import com.signlanguage.backend.user.entity.Role;
import com.signlanguage.backend.user.entity.User;
import com.signlanguage.backend.user.repository.UserRepository;
import com.signlanguage.backend.admin.service.SystemLogService;


import lombok.RequiredArgsConstructor;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.security.core.AuthenticationException;

@Service
@RequiredArgsConstructor
public class AuthServiceImpl implements AuthService {

    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;
    private final JwtService jwtService;
    private final AuthenticationManager authenticationManager;
    private final SystemLogService systemLogService;

    @Override
    public AuthenticationResponse register(RegisterRequest request) {

        if (userRepository.existsByEmail(request.getEmail())) {
            throw new RuntimeException(AppConstants.EMAIL_ALREADY_EXISTS);
        }

        User user = User.builder()
                .fullName(request.getFullName())
                .email(request.getEmail())
                .password(passwordEncoder.encode(request.getPassword()))
                .role(Role.USER)
                .enabled(true)
                .build();

        User savedUser = userRepository.save(user);

        systemLogService.createLog(
               savedUser,
              "User registered",
              "Authentication",
              "Success",
              "New user registered successfully."
            );

        String jwtToken = jwtService.generateToken(user.getEmail());

        return AuthenticationResponse.builder()
                .token(jwtToken)
                .tokenType("Bearer")
                .userId(user.getId())
                .fullName(user.getFullName())
                .email(user.getEmail())
                .role(user.getRole())
                .build();
    }

    
@Override
public AuthenticationResponse login(LoginRequest request) {

    try {
        authenticationManager.authenticate(
                new UsernamePasswordAuthenticationToken(
                        request.getEmail(),
                        request.getPassword()
                )
        );
    } catch (AuthenticationException ex) {

        systemLogService.createLog(
                userRepository.findByEmail(request.getEmail())
                        .orElse(null),
                "User login failed",
                "Authentication",
                "Failed",
                "Login failed due to invalid credentials."
        );

        throw ex;
    }

    User user = userRepository.findByEmail(request.getEmail())
            .orElseThrow(() -> new RuntimeException("User not found."));

    String jwtToken = jwtService.generateToken(user.getEmail());

    systemLogService.createLog(
            user,
            "User login",
            "Authentication",
            "Success",
            "User logged in successfully."
    );

    return AuthenticationResponse.builder()
        .token(jwtToken)
        .tokenType("Bearer")
        .userId(user.getId())
        .fullName(user.getFullName())
        .email(user.getEmail())
        .role(user.getRole())
        .build();
}

}