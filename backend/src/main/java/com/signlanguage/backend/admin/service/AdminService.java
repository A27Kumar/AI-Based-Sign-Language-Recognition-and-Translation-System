package com.signlanguage.backend.admin.service;

import com.signlanguage.backend.admin.dto.DashboardResponse;
import com.signlanguage.backend.admin.dto.FeedbackSummaryResponse;
import com.signlanguage.backend.admin.dto.TranslationSummaryResponse;
import com.signlanguage.backend.admin.dto.UserSummaryResponse;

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
}