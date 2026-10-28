package com.signlanguage.backend.admin.service;

import com.signlanguage.backend.admin.dto.DashboardResponse;
import com.signlanguage.backend.admin.dto.FeedbackSummaryResponse;
import com.signlanguage.backend.admin.dto.SystemLogResponse;
import com.signlanguage.backend.admin.dto.TranslationSummaryResponse;
import com.signlanguage.backend.admin.dto.UserSummaryResponse;
import com.signlanguage.backend.admin.dto.UpdateUserRequest;
import com.signlanguage.backend.admin.dto.CreateUserRequest;


import java.util.List;

public interface AdminService {

    /**
     * Dashboard statistics.
     */
    DashboardResponse getDashboard();

    /**
     * Get all users.
     */
    List<UserSummaryResponse> getAllUsers();

    /**
    * Create a new user.
    */
    UserSummaryResponse createUser(CreateUserRequest request);

    /**
    * Get user by ID.
    */
    UserSummaryResponse getUserById(Long userId);

    /**
    * Update user account status.
    */
    UserSummaryResponse updateUserStatus(Long userId, boolean enabled);

    /**
    * Update user details.
    */
    UserSummaryResponse updateUser(Long userId, UpdateUserRequest request);

    /**
     * Delete user by ID.
     */
    void deleteUser(Long userId);

    /**
     * Get all translations.
     */
    List<TranslationSummaryResponse> getAllTranslations();

    /**
     * Delete translation by ID.
     */
    void deleteTranslation(Long translationId);

    /**
     * Get all feedback.
     */
    List<FeedbackSummaryResponse> getAllFeedback();

    /**
     * Delete feedback by ID.
     */
    void deleteFeedback(Long feedbackId);

    /**
     *  System logs
     */

    List<SystemLogResponse> getAllLogs();

    

}