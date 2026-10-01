package com.signlanguage.backend.translation.controller;

import com.signlanguage.backend.common.response.ApiResponse;
import com.signlanguage.backend.translation.dto.TranslationRequest;
import com.signlanguage.backend.translation.dto.TranslationResponse;
import com.signlanguage.backend.translation.service.TranslationService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/translations")
@RequiredArgsConstructor
public class TranslationController {

    private final TranslationService translationService;

    @PostMapping
    public ResponseEntity<ApiResponse<TranslationResponse>> saveTranslation(
            @Valid @RequestBody TranslationRequest request,
            Authentication authentication) {

        TranslationResponse response = translationService.saveTranslation(
                request,
                authentication.getName()
        );

        return ResponseEntity.ok(
                ApiResponse.<TranslationResponse>builder()
                        .success(true)
                        .message("Translation saved successfully.")
                        .data(response)
                        .build()
        );
    }

    @GetMapping
    public ResponseEntity<ApiResponse<List<TranslationResponse>>> getAllTranslations(
            Authentication authentication) {

        List<TranslationResponse> response =
                translationService.getAllTranslations(authentication.getName());

        return ResponseEntity.ok(
                ApiResponse.<List<TranslationResponse>>builder()
                        .success(true)
                        .message("Translation history fetched successfully.")
                        .data(response)
                        .build()
        );
    }

    @GetMapping("/{id}")
    public ResponseEntity<ApiResponse<TranslationResponse>> getTranslationById(
            @PathVariable Long id,
            Authentication authentication) {

        TranslationResponse response =
                translationService.getTranslationById(
                        id,
                        authentication.getName()
                );

        return ResponseEntity.ok(
                ApiResponse.<TranslationResponse>builder()
                        .success(true)
                        .message("Translation fetched successfully.")
                        .data(response)
                        .build()
        );
    }

    @PutMapping("/{id}")
     public ResponseEntity<ApiResponse<TranslationResponse>> updateTranslation(
        @PathVariable Long id,
        @RequestParam String translatedText,
        @RequestParam String language,
        Authentication authentication) {

    TranslationResponse response =
            translationService.updateTranslation(
                    id,
                    translatedText,
                    language,
                    authentication.getName()
            );

    return ResponseEntity.ok(
            ApiResponse.<TranslationResponse>builder()
                    .success(true)
                    .message("Translation updated successfully.")
                    .data(response)
                    .build()
        );
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<ApiResponse<Void>> deleteTranslation(
            @PathVariable Long id,
            Authentication authentication) {

        translationService.deleteTranslation(
                id,
                authentication.getName()
        );

        return ResponseEntity.ok(
                ApiResponse.<Void>builder()
                        .success(true)
                        .message("Translation deleted successfully.")
                        .build()
        );
    }

    @DeleteMapping
    public ResponseEntity<ApiResponse<Void>> deleteAllTranslations(
            Authentication authentication) {

        translationService.deleteAllTranslations(
                authentication.getName()
        );

        return ResponseEntity.ok(
                ApiResponse.<Void>builder()
                        .success(true)
                        .message("Translation history cleared successfully.")
                        .build()
        );
    }
}
