package com.signlanguage.backend.translation.service;

import com.signlanguage.backend.translation.dto.TranslationRequest;
import com.signlanguage.backend.translation.dto.TranslationResponse;

import java.util.List;

public interface TranslationService {

    /**
     * Save a new translation.
     */
    TranslationResponse saveTranslation(
            TranslationRequest request,
            String userEmail
    );

    /**
     * Get all translations of logged-in user.
     */
    List<TranslationResponse> getAllTranslations(
            String userEmail
    );

    /**
     * Get translation by ID.
     */
    TranslationResponse getTranslationById(
            Long id,
            String userEmail
    );

    /**
     * Update translated text of an existing translation.
     */
    TranslationResponse updateTranslation(
            Long id,
            String translatedText,
            String language,
            String userEmail
    );

    /**
     * Delete one translation.
     */
    void deleteTranslation(
            Long id,
            String userEmail
    );

    /**
     * Delete all translations.
     */
    void deleteAllTranslations(
            String userEmail
    );
}