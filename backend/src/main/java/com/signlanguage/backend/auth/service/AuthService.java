package com.signlanguage.backend.auth.service;

import com.signlanguage.backend.auth.dto.AuthenticationResponse;
import com.signlanguage.backend.auth.dto.RegisterRequest;
import com.signlanguage.backend.auth.dto.LoginRequest;

public interface AuthService {

    AuthenticationResponse register(RegisterRequest request);

    AuthenticationResponse login(LoginRequest request);
}