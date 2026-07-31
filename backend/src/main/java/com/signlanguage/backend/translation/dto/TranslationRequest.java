package com.signlanguage.backend.translation.dto;

import jakarta.validation.constraints.Max;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class TranslationRequest {

    @NotBlank(message = "Recognized text is required.")
    @Size(max = 5000,
            message = "Recognized text cannot exceed 5000 characters.")
    private String recognizedText;

    @NotBlank(message = "Translated text is required.")
    @Size(max = 5000,
            message = "Translated text cannot exceed 5000 characters.")
    private String translatedText;

    @NotBlank(message = "Language is required.")
    @Size(max = 30,
            message = "Language cannot exceed 30 characters.")
    private String language;

    @NotNull(message = "Confidence is required.")
    @Min(value = 0,
            message = "Confidence cannot be less than 0.")
    @Max(value = 100,
            message = "Confidence cannot be greater than 100.")
    private Double confidence;
}