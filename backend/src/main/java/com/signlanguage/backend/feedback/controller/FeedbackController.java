package com.signlanguage.backend.feedback.controller;

import com.signlanguage.backend.common.response.ApiResponse;
import com.signlanguage.backend.feedback.dto.FeedbackRequest;
import com.signlanguage.backend.feedback.dto.FeedbackResponse;
import com.signlanguage.backend.feedback.service.FeedbackService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/feedback")
@RequiredArgsConstructor
public class FeedbackController {

    private final FeedbackService feedbackService;

    @PostMapping
    public ResponseEntity<ApiResponse<FeedbackResponse>> submitFeedback(
            @Valid @RequestBody FeedbackRequest request,
            Authentication authentication) {

        FeedbackResponse response = feedbackService.submitFeedback(
                request,
                authentication.getName()
        );

        return ResponseEntity.ok(
                ApiResponse.<FeedbackResponse>builder()
                        .success(true)
                        .message("Feedback submitted successfully.")
                        .data(response)
                        .build()
        );
    }

    @GetMapping("/my")
    public ResponseEntity<ApiResponse<List<FeedbackResponse>>> getMyFeedback(
            Authentication authentication) {

        List<FeedbackResponse> response =
                feedbackService.getMyFeedback(authentication.getName());

        return ResponseEntity.ok(
                ApiResponse.<List<FeedbackResponse>>builder()
                        .success(true)
                        .message("Feedback fetched successfully.")
                        .data(response)
                        .build()
        );
    }

    @GetMapping("/{id}")
    public ResponseEntity<ApiResponse<FeedbackResponse>> getFeedbackById(
            @PathVariable Long id,
            Authentication authentication) {

        FeedbackResponse response =
                feedbackService.getFeedbackById(
                        id,
                        authentication.getName()
                );

        return ResponseEntity.ok(
                ApiResponse.<FeedbackResponse>builder()
                        .success(true)
                        .message("Feedback fetched successfully.")
                        .data(response)
                        .build()
        );
    }

    @PutMapping("/{id}")
    public ResponseEntity<ApiResponse<FeedbackResponse>> updateFeedback(
            @PathVariable Long id,
            @Valid @RequestBody FeedbackRequest request,
            Authentication authentication) {

        FeedbackResponse response =
                feedbackService.updateFeedback(
                        id,
                        request,
                        authentication.getName()
                );

        return ResponseEntity.ok(
                ApiResponse.<FeedbackResponse>builder()
                        .success(true)
                        .message("Feedback updated successfully.")
                        .data(response)
                        .build()
        );
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<ApiResponse<Void>> deleteFeedback(
            @PathVariable Long id,
            Authentication authentication) {

        feedbackService.deleteFeedback(
                id,
                authentication.getName()
        );

        return ResponseEntity.ok(
                ApiResponse.<Void>builder()
                        .success(true)
                        .message("Feedback deleted successfully.")
                        .build()
        );
    }

    @DeleteMapping
    public ResponseEntity<ApiResponse<Void>> deleteAllFeedback(
            Authentication authentication) {

        feedbackService.deleteAllFeedback(
                authentication.getName()
        );

        return ResponseEntity.ok(
                ApiResponse.<Void>builder()
                        .success(true)
                        .message("All feedback deleted successfully.")
                        .build()
        );
    }
}