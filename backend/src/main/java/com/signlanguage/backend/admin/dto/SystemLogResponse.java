package com.signlanguage.backend.admin.dto;

import lombok.Builder;
import lombok.Data;

import java.time.LocalDateTime;

@Data
@Builder
public class SystemLogResponse {

    private Long id;
    private Long userId;
    private String user;
    private String action;
    private String module;
    private String status;
    private String details;
    private LocalDateTime createdAt;
}
