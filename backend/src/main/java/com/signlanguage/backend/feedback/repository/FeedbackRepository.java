package com.signlanguage.backend.feedback.repository;

import com.signlanguage.backend.feedback.dto.FeedbackResponse;
import com.signlanguage.backend.feedback.entity.Feedback;
import com.signlanguage.backend.user.entity.User;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;

public interface FeedbackRepository extends JpaRepository<Feedback, Long> {

    /**
     * Get all feedback submitted by a user.
     */
    List<Feedback> findByUserOrderByCreatedAtDesc(User user);

    /**
     * Get a specific feedback of a user.
     */
    Optional<Feedback> findByIdAndUser(Long id, User user);

    /**
     * Delete a specific feedback of a user.
     */
    void deleteByIdAndUser(Long id, User user);

    /**
     * Delete all feedback of a user.
     */
    void deleteByUser(User user);


}
