package com.signlanguage.backend.service;

import com.signlanguage.backend.dto.LoginRequest;
import com.signlanguage.backend.dto.RegisterRequest;
import com.signlanguage.backend.dto.UserResponse;

public interface UserService {

    UserResponse register(RegisterRequest request);

    String login(LoginRequest request);

    UserResponse getUserById(Long userId);

    UserResponse getUserByEmail(String email);

    UserResponse updateProfile(Long userId, UserResponse request);

    void deleteUser(Long userId);
}
