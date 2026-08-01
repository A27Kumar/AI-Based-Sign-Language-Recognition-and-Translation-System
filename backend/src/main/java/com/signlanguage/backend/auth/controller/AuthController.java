package com.signlanguage.backend.auth.controller;

import com.signlanguage.backend.auth.dto.AuthenticationResponse;
import com.signlanguage.backend.auth.dto.LoginRequest;
import com.signlanguage.backend.auth.dto.RegisterRequest;
import com.signlanguage.backend.auth.service.AuthService;
import com.signlanguage.backend.common.response.ApiResponse;

import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/auth")
@RequiredArgsConstructor
public class AuthController {

    private final AuthService authService;

    @PostMapping("/register")
    public ResponseEntity<ApiResponse<AuthenticationResponse>> register(
            @Valid @RequestBody RegisterRequest request) {

        AuthenticationResponse response = authService.register(request);

        ApiResponse<AuthenticationResponse> apiResponse =
                ApiResponse.<AuthenticationResponse>builder()
                        .success(true)
                        .message("User registered successfully.")
                        .data(response)
                        .build();

        return ResponseEntity
                .status(HttpStatus.CREATED)
                .body(apiResponse);
    }

    @PostMapping("/login")
    public ResponseEntity<ApiResponse<AuthenticationResponse>> login(
            @Valid @RequestBody LoginRequest request) {

        AuthenticationResponse response = authService.login(request);

        ApiResponse<AuthenticationResponse> apiResponse =
                ApiResponse.<AuthenticationResponse>builder()
                        .success(true)
                        .message("Login successful.")
                        .data(response)
                        .build();

        return ResponseEntity.ok(apiResponse);
    }
}
