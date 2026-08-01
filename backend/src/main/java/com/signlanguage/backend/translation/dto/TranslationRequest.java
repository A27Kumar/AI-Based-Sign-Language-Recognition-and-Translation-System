package com.signlanguage.backend.translation.dto;

import jakarta.validation.constraints.DecimalMax;
import jakarta.validation.constraints.DecimalMin;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class TranslationRequest {

    @NotBlank(message = "Recognized text is required.")
    @Size(max = 500, message = "Recognized text must not exceed 500 characters.")
    private String recognizedText;

    @NotBlank(message = "Translated text is required.")
    @Size(max = 500, message = "Translated text must not exceed 500 characters.")
    private String translatedText;

    @NotBlank(message = "Language is required.")
    @Size(max = 50, message = "Language name must not exceed 50 characters.")
    private String language;

    @NotNull(message = "Confidence score is required.")
    @DecimalMin(value = "0.0", message = "Confidence must be at least 0.")
    @DecimalMax(value = "100.0", message = "Confidence cannot exceed 100.")
    private Double confidence;
}