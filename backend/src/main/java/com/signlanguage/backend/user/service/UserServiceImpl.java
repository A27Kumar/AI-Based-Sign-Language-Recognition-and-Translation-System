package com.signlanguage.backend.user.service;

import com.signlanguage.backend.common.constants.AppConstants;
import com.signlanguage.backend.common.exception.ResourceNotFoundException;
import com.signlanguage.backend.user.dto.ChangePasswordRequest;
import com.signlanguage.backend.user.dto.UpdateProfileRequest;
import com.signlanguage.backend.user.dto.UserResponse;
import com.signlanguage.backend.user.entity.User;
import com.signlanguage.backend.user.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class UserServiceImpl implements UserService {

    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;

    @Override
    public UserResponse getCurrentUser() {

        User user = getAuthenticatedUser();

        return mapToUserResponse(user);
    }

    @Override
    public UserResponse updateProfile(UpdateProfileRequest request) {

        User user = getAuthenticatedUser();

        user.setFullName(request.getFullName());
        user.setProfileImage(request.getProfileImage());

        userRepository.save(user);

        return mapToUserResponse(user);
    }

    @Override
    public void changePassword(ChangePasswordRequest request) {

        User user = getAuthenticatedUser();

        if (!passwordEncoder.matches(
                request.getCurrentPassword(),
                user.getPassword())) {

            throw new RuntimeException(AppConstants.INVALID_PASSWORD);
        }

        if (!request.getNewPassword()
                .equals(request.getConfirmPassword())) {

            throw new RuntimeException("Passwords do not match.");
        }

        user.setPassword(
                passwordEncoder.encode(request.getNewPassword())
        );

        userRepository.save(user);
    }

    /**
     * Returns currently authenticated user.
     */
    private User getAuthenticatedUser() {

        Authentication authentication =
                SecurityContextHolder.getContext().getAuthentication();

        String email = authentication.getName();

        return userRepository.findByEmail(email)
                .orElseThrow(() ->
                  new ResourceNotFoundException(
                     AppConstants.USER_NOT_FOUND
                 ));
    }

    /**
     * Converts User entity to UserResponse DTO.
     */
    private UserResponse mapToUserResponse(User user) {

        return UserResponse.builder()
                .id(user.getId())
                .fullName(user.getFullName())
                .email(user.getEmail())
                .role(user.getRole())
                .profileImage(user.getProfileImage())
                .enabled(user.isEnabled())
                .createdAt(user.getCreatedAt())
                .updatedAt(user.getUpdatedAt())
                .build();
    }
}