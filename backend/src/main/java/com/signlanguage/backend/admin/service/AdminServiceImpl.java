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
import com.signlanguage.backend.admin.dto.UpdateUserRequest;
import com.signlanguage.backend.admin.dto.CreateUserRequest;
import com.signlanguage.backend.admin.dto.SystemLogResponse;
import com.signlanguage.backend.admin.entity.SystemLog;
import com.signlanguage.backend.admin.repository.SystemLogRepository;

import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.crypto.password.PasswordEncoder;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class AdminServiceImpl implements AdminService {

    private final UserRepository userRepository;
    private final TranslationRepository translationRepository;
    private final FeedbackRepository feedbackRepository;
    private final PasswordEncoder passwordEncoder;
    private final SystemLogRepository systemLogRepository;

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
    public UserSummaryResponse createUser(CreateUserRequest request) {

    String email = request.getEmail().trim();

    if (userRepository.existsByEmail(email)) {
        throw new RuntimeException(AppConstants.EMAIL_ALREADY_EXISTS);
    }

    User user = User.builder()
            .fullName(request.getFullName().trim())
            .email(email)
            .password(passwordEncoder.encode(request.getPassword()))
            .role(request.getRole())
            .enabled(true)
            .build();

    User savedUser = userRepository.save(user);

    createLog(
        getCurrentAdmin(),
        "User created",
        "User Management",
        "Success",
        "Created user: " + savedUser.getEmail()
     );

    return mapUserToResponse(savedUser);
    }


    @Override
    public UserSummaryResponse getUserById(Long userId) {

    User user = userRepository.findById(userId)
            .orElseThrow(() ->
                    new RuntimeException(AppConstants.USER_NOT_FOUND));

    return mapUserToResponse(user);
    }

    @Override
    public UserSummaryResponse updateUserStatus(
        Long userId,
        boolean enabled) {

    User user = userRepository.findById(userId)
            .orElseThrow(() ->
                    new RuntimeException(AppConstants.USER_NOT_FOUND));

    user.setEnabled(enabled);

    User updatedUser = userRepository.save(user);

    createLog(
        getCurrentAdmin(),
        enabled ? "User enabled" : "User disabled",
        "User Management",
        "Success",
        "Updated status for user: " + updatedUser.getEmail()
    );

    return mapUserToResponse(updatedUser);
    }

    @Override
    public UserSummaryResponse updateUser(
        Long userId,
        UpdateUserRequest request) {

    User user = userRepository.findById(userId)
            .orElseThrow(() ->
                    new RuntimeException(AppConstants.USER_NOT_FOUND));

    boolean emailChanged =
            !user.getEmail().equalsIgnoreCase(request.getEmail().trim());

    if (emailChanged &&
            userRepository.findByEmail(request.getEmail().trim()).isPresent()) {
        throw new RuntimeException("Email is already registered.");
    }

    user.setFullName(request.getFullName().trim());
    user.setEmail(request.getEmail().trim());
    user.setRole(request.getRole());

    User updatedUser = userRepository.save(user);

    createLog(
        getCurrentAdmin(),
        "User updated",
        "User Management",
        "Success",
        "Updated user: " + updatedUser.getEmail()
     );

    return mapUserToResponse(updatedUser);
    }

    
    @Override
    public void deleteUser(Long userId) {

    User user = userRepository.findById(userId)
            .orElseThrow(() ->
                    new RuntimeException(AppConstants.USER_NOT_FOUND));

    String deletedUserEmail = user.getEmail();

    createLog(
            getCurrentAdmin(),
            "User deleted",
            "User Management",
            "Success",
            "Deleted user: " + deletedUserEmail
    );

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

    System.out.println("DEBUG: deleteTranslation called for ID: " + translationId);

    Translation translation = translationRepository
            .findById(translationId)
            .orElseThrow(() ->
                    new RuntimeException(AppConstants.TRANSLATION_NOT_FOUND));

    String recognizedText = translation.getRecognizedText();

    createLog(
            getCurrentAdmin(),
            "Translation deleted",
            "Translation Management",
            "Success",
            "Deleted translation ID: " + translationId
            + ", Recognized text: " + recognizedText
    );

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

                        createLog(
        getCurrentAdmin(),
        "Feedback deleted",
        "Feedback Management",
        "Success",
        "Deleted feedback ID: " + feedbackId
        );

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

    /*
   *System logs
   */

    @Override
    public List<SystemLogResponse> getAllLogs() {
    return systemLogRepository.findAll()
            .stream()
            .sorted((a, b) ->
                    b.getCreatedAt().compareTo(a.getCreatedAt()))
            .map(this::mapSystemLogToResponse)
            .toList();
     }
 
    private SystemLogResponse mapSystemLogToResponse(SystemLog log) {
    User user = log.getUser();

    return SystemLogResponse.builder()
            .id(log.getId())
            .userId(user != null ? user.getId() : null)
            .user(user != null ? user.getFullName() : "System")
            .action(log.getAction())
            .module(log.getModule())
            .status(log.getStatus())
            .details(log.getDetails())
            .createdAt(log.getCreatedAt())
            .build();
    }

 
    private User getCurrentAdmin() {
    Authentication authentication =
            SecurityContextHolder.getContext().getAuthentication();

    if (authentication == null || !authentication.isAuthenticated()) {
        return null;
    }

    return userRepository.findByEmail(authentication.getName())
            .orElse(null);
   }


 public void createLog(
        User user,
        String action,
        String module,
        String status,
        String details) {

    SystemLog log = SystemLog.builder()
            .user(user)
            .action(action)
            .module(module)
            .status(status)
            .details(details)
            .build();

    systemLogRepository.save(log);
 }

 
}