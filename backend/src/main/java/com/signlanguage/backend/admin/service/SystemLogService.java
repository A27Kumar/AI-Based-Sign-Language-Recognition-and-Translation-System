package com.signlanguage.backend.admin.service;

import com.signlanguage.backend.admin.entity.SystemLog;
import com.signlanguage.backend.admin.repository.SystemLogRepository;
import com.signlanguage.backend.user.entity.User;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class SystemLogService {

    private final SystemLogRepository systemLogRepository;

    public void createLog(
            User user,
            String action,
            String module,
            String status,
            String details) {

        SystemLog log = SystemLog.builder()
                .user(user)
                .action(action)
                .module(module)
                .status(status)
                .details(details)
                .build();

        systemLogRepository.save(log);
    }
}