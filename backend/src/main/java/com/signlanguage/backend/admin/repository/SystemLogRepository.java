package com.signlanguage.backend.admin.repository;

import com.signlanguage.backend.admin.entity.SystemLog;
import org.springframework.data.jpa.repository.JpaRepository;

public interface SystemLogRepository
        extends JpaRepository<SystemLog, Long> {
}
