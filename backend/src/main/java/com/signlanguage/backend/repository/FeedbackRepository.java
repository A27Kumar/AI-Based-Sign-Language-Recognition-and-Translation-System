package com.signlanguage.backend.repository;

import com.signlanguage.backend.entity.Feedback;
import com.signlanguage.backend.entity.User;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface FeedbackRepository extends JpaRepository<Feedback, Long> {

    List<Feedback> findByUser(User user);

    List<Feedback> findByUserUserId(Long userId);
}
