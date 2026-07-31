package com.signlanguage.backend.translation.repository;

import com.signlanguage.backend.translation.entity.Translation;
import com.signlanguage.backend.user.entity.User;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;

public interface TranslationRepository
        extends JpaRepository<Translation, Long> {

    /**
     * Get all translations of a user.
     */
    List<Translation> findByUserOrderByCreatedAtDesc(User user);

    /**
     * Get one translation of a user.
     */
    Optional<Translation> findByIdAndUser(Long id, User user);

    /**
     * Delete one translation of a user.
     */
    void deleteByIdAndUser(Long id, User user);

    /**
     * Delete all translations of a user.
     */
    void deleteByUser(User user);
}