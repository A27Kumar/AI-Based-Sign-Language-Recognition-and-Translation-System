package com.signlanguage.backend.admin.dto;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class DashboardResponse {

    private Long totalUsers;

    private Long totalAdmins;

    private Long totalActiveUsers;

    private Long totalTranslations;

    private Long totalFeedback;
}
