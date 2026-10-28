package com.signlanguage.backend.feedback.service;

import com.signlanguage.backend.common.constants.AppConstants;
import com.signlanguage.backend.feedback.dto.FeedbackRequest;
import com.signlanguage.backend.feedback.dto.FeedbackResponse;
import com.signlanguage.backend.feedback.entity.Feedback;
import com.signlanguage.backend.feedback.repository.FeedbackRepository;
import com.signlanguage.backend.user.entity.User;
import com.signlanguage.backend.user.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class FeedbackServiceImpl implements FeedbackService {

    private final FeedbackRepository feedbackRepository;
    private final UserRepository userRepository;

    @Override
    public FeedbackResponse submitFeedback(
            FeedbackRequest request,
            String userEmail) {

        User user = getUserByEmail(userEmail);

        Feedback feedback = Feedback.builder()
                .rating(request.getRating())
                .comment(request.getComment())
                .user(user)
                .build();

        Feedback saved = feedbackRepository.save(feedback);

        return mapToResponse(saved);
    }

    @Override
    public List<FeedbackResponse> getMyFeedback(
            String userEmail) {

        User user = getUserByEmail(userEmail);

        return feedbackRepository
                .findByUserOrderByCreatedAtDesc(user)
                .stream()
                .map(this::mapToResponse)
                .toList();
    }

    @Override
    public List<FeedbackResponse> getAllFeedbackForAdmin() {
    return feedbackRepository.findAll()
            .stream()
            .sorted((a, b) ->
                    b.getCreatedAt().compareTo(a.getCreatedAt()))
            .map(this::mapToResponse)
            .toList();
     }

    @Override
    public FeedbackResponse getFeedbackById(
            Long id,
            String userEmail) {

        User user = getUserByEmail(userEmail);

        Feedback feedback = feedbackRepository
                .findByIdAndUser(id, user)
                .orElseThrow(() ->
                        new RuntimeException(AppConstants.FEEDBACK_NOT_FOUND));

        return mapToResponse(feedback);
    }

    @Override
    public FeedbackResponse updateFeedback(
            Long id,
            FeedbackRequest request,
            String userEmail) {

        User user = getUserByEmail(userEmail);

        Feedback feedback = feedbackRepository
                .findByIdAndUser(id, user)
                .orElseThrow(() ->
                        new RuntimeException(AppConstants.FEEDBACK_NOT_FOUND));

        feedback.setRating(request.getRating());
        feedback.setComment(request.getComment());

        Feedback updated = feedbackRepository.save(feedback);

        return mapToResponse(updated);
    }

    @Override
    public void deleteFeedback(
            Long id,
            String userEmail) {

        User user = getUserByEmail(userEmail);

        Feedback feedback = feedbackRepository
                .findByIdAndUser(id, user)
                .orElseThrow(() ->
                        new RuntimeException(AppConstants.FEEDBACK_NOT_FOUND));

        feedbackRepository.delete(feedback);
    }

    @Override
    public void deleteAllFeedback(
            String userEmail) {

        User user = getUserByEmail(userEmail);

        feedbackRepository.deleteByUser(user);
    }

    /**
     * Get user by email.
     */
    private User getUserByEmail(String email) {

        return userRepository.findByEmail(email)
                .orElseThrow(() ->
                        new RuntimeException(AppConstants.USER_NOT_FOUND));
    }

    /**
     * Convert Entity -> DTO.
     */
    private FeedbackResponse mapToResponse(Feedback feedback) {
    User user = feedback.getUser();

    return FeedbackResponse.builder()
            .id(feedback.getId())
            .rating(feedback.getRating())
            .comment(feedback.getComment())
            .createdAt(feedback.getCreatedAt())
            .updatedAt(feedback.getUpdatedAt())
            .userId(user.getId())
            .userName(user.getFullName())
            .userEmail(user.getEmail())
            .build();
        }
}
