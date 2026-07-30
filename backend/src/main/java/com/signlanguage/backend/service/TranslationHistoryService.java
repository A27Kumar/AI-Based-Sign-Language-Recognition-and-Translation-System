package com.signlanguage.backend.service;

import com.signlanguage.backend.dto.TranslationResponse;

import java.util.List;

public interface TranslationHistoryService {

    TranslationResponse saveTranslation(Long userId,
                                        String recognizedSign,
                                        String translatedText,
                                        Double confidenceScore,
                                        Integer processingTimeMs);

    List<TranslationResponse> getTranslationHistoryByUser(Long userId);

    TranslationResponse getTranslationById(Long historyId);

    void deleteTranslation(Long historyId);
}
