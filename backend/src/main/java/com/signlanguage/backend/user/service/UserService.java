package com.signlanguage.backend.user.service;

import com.signlanguage.backend.user.dto.ChangePasswordRequest;
import com.signlanguage.backend.user.dto.UpdateProfileRequest;
import com.signlanguage.backend.user.dto.UserResponse;

public interface UserService {

    /**
     * Get currently logged-in user's profile.
     */
    UserResponse getCurrentUser();

    /**
     * Update logged-in user's profile.
     */
    UserResponse updateProfile(UpdateProfileRequest request);

    /**
     * Change logged-in user's password.
     */
    void changePassword(ChangePasswordRequest request);
}