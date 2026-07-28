package com.signlanguage.backend.repository;

import com.signlanguage.backend.entity.TranslationHistory;
import com.signlanguage.backend.entity.User;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface TranslationHistoryRepository extends JpaRepository<TranslationHistory, Long> {

    List<TranslationHistory> findByUser(User user);

    List<TranslationHistory> findByUserUserId(Long userId);
}