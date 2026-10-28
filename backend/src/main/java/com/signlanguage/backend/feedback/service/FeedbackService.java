package com.signlanguage.backend.feedback.service;

import com.signlanguage.backend.feedback.dto.FeedbackRequest;
import com.signlanguage.backend.feedback.dto.FeedbackResponse;

import java.util.List;

public interface FeedbackService {

    /**
     * Submit new feedback.
     */
    FeedbackResponse submitFeedback(
            FeedbackRequest request,
            String userEmail
    );

    /**
     * Get all feedback of logged-in user.
     */
    List<FeedbackResponse> getMyFeedback(
            String userEmail
    );

    /**
    * Get all feedback records for admin.
    */
    List<FeedbackResponse> getAllFeedbackForAdmin();

    /**
     * Get one feedback by ID.
     */
    FeedbackResponse getFeedbackById(
            Long id,
            String userEmail
    );

    /**
     * Update feedback.
     */
    FeedbackResponse updateFeedback(
            Long id,
            FeedbackRequest request,
            String userEmail
    );

    /**
     * Delete one feedback.
     */
    void deleteFeedback(
            Long id,
            String userEmail
    );

    /**
     * Delete all feedback.
     */
    void deleteAllFeedback(
            String userEmail
    );
}
