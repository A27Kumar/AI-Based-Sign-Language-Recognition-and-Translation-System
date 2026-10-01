package com.signlanguage.backend.translation.service;

import com.signlanguage.backend.common.constants.AppConstants;
import com.signlanguage.backend.translation.dto.TranslationRequest;
import com.signlanguage.backend.translation.dto.TranslationResponse;
import com.signlanguage.backend.translation.entity.Translation;
import com.signlanguage.backend.translation.repository.TranslationRepository;
import com.signlanguage.backend.user.entity.User;
import com.signlanguage.backend.user.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class TranslationServiceImpl implements TranslationService {

    private final TranslationRepository translationRepository;
    private final UserRepository userRepository;

    @Override
    public TranslationResponse saveTranslation(
            TranslationRequest request,
            String userEmail) {

        User user = getUserByEmail(userEmail);

        Translation translation = Translation.builder()
                .recognizedText(request.getRecognizedText())
                .translatedText(request.getTranslatedText())
                .language(request.getLanguage())
                .confidence(request.getConfidence())
                .user(user)
                .build();

        Translation saved =
                translationRepository.save(translation);

        return mapToResponse(saved);
    }

    @Override
    public List<TranslationResponse> getAllTranslations(
            String userEmail) {

        User user = getUserByEmail(userEmail);

        return translationRepository
                .findByUserOrderByCreatedAtDesc(user)
                .stream()
                .map(this::mapToResponse)
                .toList();
    }

    @Override
    public TranslationResponse getTranslationById(
            Long id,
            String userEmail) {

        User user = getUserByEmail(userEmail);

        Translation translation =
                translationRepository
                        .findByIdAndUser(id, user)
                        .orElseThrow(() ->
                                new RuntimeException( AppConstants.TRANSLATION_NOT_FOUND));

        return mapToResponse(translation);
    }

    @Override
    public TranslationResponse updateTranslation(
        Long id,
        String translatedText,
        String language,
        String userEmail) {

    User user = getUserByEmail(userEmail);

    Translation translation =
            translationRepository
                    .findByIdAndUser(id, user)
                    .orElseThrow(() ->
                            new RuntimeException(
                                    AppConstants.TRANSLATION_NOT_FOUND));

    translation.setTranslatedText(translatedText);
    translation.setLanguage(language);

    Translation updated =
            translationRepository.save(translation);

    return mapToResponse(updated);
    }

    @Override
    public void deleteTranslation(
            Long id,
            String userEmail) {

        User user = getUserByEmail(userEmail);

        Translation translation =
                translationRepository
                        .findByIdAndUser(id, user)
                        .orElseThrow(() ->
                                new RuntimeException( AppConstants.TRANSLATION_NOT_FOUND));

        translationRepository.delete(translation);
    }

    @Override
    public void deleteAllTranslations(
            String userEmail) {

        User user = getUserByEmail(userEmail);

        translationRepository.deleteByUser(user);
    }

    /**
     * Find user by email.
     */
    private User getUserByEmail(String email) {

        return userRepository.findByEmail(email)
                .orElseThrow(() ->
                        new RuntimeException(AppConstants.USER_NOT_FOUND));
    }

    /**
     * Convert Entity -> DTO.
     */
    private TranslationResponse mapToResponse(
            Translation translation) {

        return TranslationResponse.builder()
                .id(translation.getId())
                .recognizedText(translation.getRecognizedText())
                .translatedText(translation.getTranslatedText())
                .language(translation.getLanguage())
                .confidence(translation.getConfidence())
                .translatedAt(translation.getCreatedAt())
                .build();
    }
}