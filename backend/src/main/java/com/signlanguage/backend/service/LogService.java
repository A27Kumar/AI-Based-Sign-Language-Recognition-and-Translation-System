package com.signlanguage.backend.service;

import com.signlanguage.backend.entity.Log;
import com.signlanguage.backend.entity.LogLevel;

import java.util.List;

public interface LogService {

    Log saveLog(Long userId,
                LogLevel logLevel,
                String action,
                String description,
                String ipAddress);

    List<Log> getLogsByUser(Long userId);

    List<Log> getLogsByLevel(LogLevel logLevel);

    List<Log> getAllLogs();

    void deleteLog(Long logId);
}
