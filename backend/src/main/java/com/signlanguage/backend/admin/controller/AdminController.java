package com.signlanguage.backend.admin.controller;

import com.signlanguage.backend.admin.dto.DashboardResponse;
import com.signlanguage.backend.admin.dto.FeedbackSummaryResponse;
import com.signlanguage.backend.admin.dto.TranslationSummaryResponse;
import com.signlanguage.backend.admin.dto.UserSummaryResponse;
import com.signlanguage.backend.admin.service.AdminService;
import com.signlanguage.backend.common.response.ApiResponse;
import com.signlanguage.backend.admin.dto.UpdateUserRequest;
import com.signlanguage.backend.admin.dto.CreateUserRequest;
import com.signlanguage.backend.admin.dto.SystemLogResponse;

import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/admin")
@RequiredArgsConstructor
@PreAuthorize("hasRole('ADMIN')")
public class AdminController {

    private final AdminService adminService;

    @GetMapping("/dashboard")
    public ResponseEntity<ApiResponse<DashboardResponse>> getDashboard() {

        DashboardResponse response = adminService.getDashboard();

        return ResponseEntity.ok(
                ApiResponse.<DashboardResponse>builder()
                        .success(true)
                        .message("Dashboard fetched successfully.")
                        .data(response)
                        .build()
        );
    }

    @GetMapping("/users")
    public ResponseEntity<ApiResponse<List<UserSummaryResponse>>> getAllUsers() {

        List<UserSummaryResponse> response = adminService.getAllUsers();

        return ResponseEntity.ok(
                ApiResponse.<List<UserSummaryResponse>>builder()
                        .success(true)
                        .message("Users fetched successfully.")
                        .data(response)
                        .build()
        );
    }

    @PostMapping("/users")
    public ResponseEntity<ApiResponse<UserSummaryResponse>> createUser(
        @Valid @RequestBody CreateUserRequest request) {

    UserSummaryResponse response = adminService.createUser(request);

    return ResponseEntity.status(201).body(
            ApiResponse.<UserSummaryResponse>builder()
                    .success(true)
                    .message("User created successfully.")
                    .data(response)
                    .build()
    );
    }

    @GetMapping("/users/{id}")
    public ResponseEntity<ApiResponse<UserSummaryResponse>> getUserById(
        @PathVariable Long id) {

    UserSummaryResponse response = adminService.getUserById(id);

    return ResponseEntity.ok(
            ApiResponse.<UserSummaryResponse>builder()
                    .success(true)
                    .message("User fetched successfully.")
                    .data(response)
                    .build()
    );
    }

    @PatchMapping("/users/{id}/status")
    public ResponseEntity<ApiResponse<UserSummaryResponse>> updateUserStatus(
        @PathVariable Long id,
        @RequestParam boolean enabled) {

    UserSummaryResponse response =
            adminService.updateUserStatus(id, enabled);

    return ResponseEntity.ok(
            ApiResponse.<UserSummaryResponse>builder()
                    .success(true)
                    .message("User status updated successfully.")
                    .data(response)
                    .build()
    );
    }

    @PutMapping("/users/{id}")
    public ResponseEntity<ApiResponse<UserSummaryResponse>> updateUser(
        @PathVariable Long id,
        @Valid @RequestBody UpdateUserRequest request) {

    UserSummaryResponse response = adminService.updateUser(id, request);

    return ResponseEntity.ok(
            ApiResponse.<UserSummaryResponse>builder()
                    .success(true)
                    .message("User updated successfully.")
                    .data(response)
                    .build()
    );
    }

    @DeleteMapping("/users/{id}")
    public ResponseEntity<ApiResponse<Void>> deleteUser(
            @PathVariable Long id) {

        adminService.deleteUser(id);

        return ResponseEntity.ok(
                ApiResponse.<Void>builder()
                        .success(true)
                        .message("User deleted successfully.")
                        .build()
        );
    }

    @GetMapping("/translations")
    public ResponseEntity<ApiResponse<List<TranslationSummaryResponse>>> getAllTranslations() {

        List<TranslationSummaryResponse> response =
                adminService.getAllTranslations();

        return ResponseEntity.ok(
                ApiResponse.<List<TranslationSummaryResponse>>builder()
                        .success(true)
                        .message("Translations fetched successfully.")
                        .data(response)
                        .build()
        );
    }

    @DeleteMapping("/translations/{id}")
    public ResponseEntity<ApiResponse<Void>> deleteTranslation(
            @PathVariable Long id) {

        adminService.deleteTranslation(id);

        return ResponseEntity.ok(
                ApiResponse.<Void>builder()
                        .success(true)
                        .message("Translation deleted successfully.")
                        .build()
        );
    }

    @GetMapping("/feedback")
    public ResponseEntity<ApiResponse<List<FeedbackSummaryResponse>>> getAllFeedback() {

        List<FeedbackSummaryResponse> response =
                adminService.getAllFeedback();

        return ResponseEntity.ok(
                ApiResponse.<List<FeedbackSummaryResponse>>builder()
                        .success(true)
                        .message("Feedback fetched successfully.")
                        .data(response)
                        .build()
        );
    }

    @DeleteMapping("/feedback/{id}")
    public ResponseEntity<ApiResponse<Void>> deleteFeedback(
            @PathVariable Long id) {

        adminService.deleteFeedback(id);

        return ResponseEntity.ok(
                ApiResponse.<Void>builder()
                        .success(true)
                        .message("Feedback deleted successfully.")
                        .build()
        );
    }

    @GetMapping("/logs")
    public ResponseEntity<ApiResponse<List<SystemLogResponse>>> getAllLogs() {

    List<SystemLogResponse> response = adminService.getAllLogs();

    return ResponseEntity.ok(
            ApiResponse.<List<SystemLogResponse>>builder()
                    .success(true)
                    .message("System logs fetched successfully.")
                    .data(response)
                    .build()
    );
   }
}
