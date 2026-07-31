package com.signlanguage.backend.translation.dto;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class TranslationResponse {

    private Long id;

    private String recognizedText;

    private String translatedText;

    private String language;

    private Double confidence;

    private LocalDateTime translatedAt;
}
