package com.signlanguage.backend.service;

import com.signlanguage.backend.dto.FeedbackRequest;

import java.util.List;

public interface FeedbackService {

    void submitFeedback(Long userId, FeedbackRequest request);

    List<FeedbackRequest> getFeedbackByUser(Long userId);

    List<FeedbackRequest> getAllFeedback();

    void deleteFeedback(Long feedbackId);
}