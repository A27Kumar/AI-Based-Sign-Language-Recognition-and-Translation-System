package com.signlanguage.backend.dto;

import lombok.*;

import java.math.BigDecimal;
import java.time.LocalDateTime;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class TranslationResponse {

    private Long historyId;

    private String recognizedSign;

    private String translatedText;

    private BigDecimal confidenceScore;

    private Integer processingTimeMs;

    private LocalDateTime createdAt;
}