package com.signlanguage.backend.dto;

import com.signlanguage.backend.entity.Role;
import lombok.*;

import java.time.LocalDateTime;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class UserResponse {

    private Long userId;

    private String fullName;

    private String email;

    private Role role;

    private String profileImage;

    private LocalDateTime createdAt;
}