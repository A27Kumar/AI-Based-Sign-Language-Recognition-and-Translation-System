package com.signlanguage.backend.repository;

import com.signlanguage.backend.entity.Log;
import com.signlanguage.backend.entity.LogLevel;
import com.signlanguage.backend.entity.User;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface LogRepository extends JpaRepository<Log, Long> {

    List<Log> findByUser(User user);

    List<Log> findByUserUserId(Long userId);

    List<Log> findByLogLevel(LogLevel logLevel);
}