package com.signlanguage.backend.admin.service;

import com.signlanguage.backend.admin.dto.DashboardResponse;
import com.signlanguage.backend.admin.dto.FeedbackSummaryResponse;
import com.signlanguage.backend.admin.dto.TranslationSummaryResponse;
import com.signlanguage.backend.admin.dto.UserSummaryResponse;
import com.signlanguage.backend.common.constants.AppConstants;
import com.signlanguage.backend.feedback.entity.Feedback;
import com.signlanguage.backend.feedback.repository.FeedbackRepository;
import com.signlanguage.backend.translation.entity.Translation;
import com.signlanguage.backend.translation.repository.TranslationRepository;
import com.signlanguage.backend.user.entity.Role;
import com.signlanguage.backend.user.entity.User;
import com.signlanguage.backend.user.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class AdminServiceImpl implements AdminService {

    private final UserRepository userRepository;
    private final TranslationRepository translationRepository;
    private final FeedbackRepository feedbackRepository;

    @Override
    public DashboardResponse getDashboard() {

        long totalUsers = userRepository.count();

        long totalAdmins = userRepository.findAll()
                .stream()
                .filter(user -> user.getRole() == Role.ADMIN)
                .count();

        long totalActiveUsers = userRepository.findAll()
                .stream()
                .filter(User::isEnabled)
                .count();

        long totalTranslations = translationRepository.count();

        long totalFeedback = feedbackRepository.count();

        return DashboardResponse.builder()
                .totalUsers(totalUsers)
                .totalAdmins(totalAdmins)
                .totalActiveUsers(totalActiveUsers)
                .totalTranslations(totalTranslations)
                .totalFeedback(totalFeedback)
                .build();
    }

        @Override
    public List<UserSummaryResponse> getAllUsers() {

        return userRepository.findAll()
                .stream()
                .map(this::mapUserToResponse)
                .toList();
    }

    @Override
    public void deleteUser(Long userId) {

        User user = userRepository.findById(userId)
                .orElseThrow(() ->
                        new RuntimeException(AppConstants.USER_NOT_FOUND));

        userRepository.delete(user);
    }

    @Override
    public List<TranslationSummaryResponse> getAllTranslations() {

        return translationRepository.findAll()
                .stream()
                .map(this::mapTranslationToResponse)
                .toList();
    }

    @Override
    public void deleteTranslation(Long translationId) {

        Translation translation = translationRepository
                .findById(translationId)
                .orElseThrow(() ->
                        new RuntimeException(AppConstants.TRANSLATION_NOT_FOUND));

        translationRepository.delete(translation);
    }

      @Override
    public List<FeedbackSummaryResponse> getAllFeedback() {

        return feedbackRepository.findAll()
                .stream()
                .map(this::mapFeedbackToResponse)
                .toList();
    }

    @Override
    public void deleteFeedback(Long feedbackId) {

        Feedback feedback = feedbackRepository
                .findById(feedbackId)
                .orElseThrow(() ->
                        new RuntimeException(AppConstants.FEEDBACK_NOT_FOUND));

        feedbackRepository.delete(feedback);
    }

        /**
     * Convert User Entity -> DTO
     */
    private UserSummaryResponse mapUserToResponse(User user) {

        return UserSummaryResponse.builder()
                .id(user.getId())
                .fullName(user.getFullName())
                .email(user.getEmail())
                .role(user.getRole())
                .enabled(user.isEnabled())
                .createdAt(user.getCreatedAt())
                .build();
    }

        /**
     * Convert Translation Entity -> DTO
     */
    private TranslationSummaryResponse mapTranslationToResponse(
            Translation translation) {

        return TranslationSummaryResponse.builder()
                .id(translation.getId())
                .userName(translation.getUser().getFullName())
                .userEmail(translation.getUser().getEmail())
                .recognizedText(translation.getRecognizedText())
                .translatedText(translation.getTranslatedText())
                .language(translation.getLanguage())
                .confidence(translation.getConfidence())
                .translatedAt(translation.getCreatedAt())
                .build();
    }

    /**
     * Convert Feedback Entity -> DTO
     */
    private FeedbackSummaryResponse mapFeedbackToResponse(
            Feedback feedback) {

        return FeedbackSummaryResponse.builder()
                .id(feedback.getId())
                .userName(feedback.getUser().getFullName())
                .userEmail(feedback.getUser().getEmail())
                .rating(feedback.getRating())
                .comment(feedback.getComment())
                .createdAt(feedback.getCreatedAt())
                .updatedAt(feedback.getUpdatedAt())
                .build();
    }
}