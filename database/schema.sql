-- ===========================================
-- AI-Based Sign Language Recognition and Translation System
-- Database Schema
-- ===========================================

CREATE DATABASE IF NOT EXISTS sign_language_db;
USE sign_language_db;

-- ===========================================
-- USERS TABLE
-- ===========================================

CREATE TABLE users (
    user_id BIGINT AUTO_INCREMENT PRIMARY KEY,
    full_name VARCHAR(100) NOT NULL,
    email VARCHAR(100) NOT NULL UNIQUE,
    password VARCHAR(255) NOT NULL,
    role ENUM('USER','ADMIN') DEFAULT 'USER',
    profile_image VARCHAR(255),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        ON UPDATE CURRENT_TIMESTAMP
);

-- ===========================================
-- TRANSLATION HISTORY TABLE
-- ===========================================

CREATE TABLE translation_history (
    history_id BIGINT AUTO_INCREMENT PRIMARY KEY,
    user_id BIGINT NOT NULL,
    recognized_sign TEXT NOT NULL,
    translated_text TEXT NOT NULL,
    confidence_score DECIMAL(5,2),
    processing_time_ms INT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT fk_translation_user
        FOREIGN KEY (user_id)
        REFERENCES users(user_id)
        ON DELETE CASCADE
);

-- ===========================================
-- FEEDBACK TABLE
-- ===========================================

CREATE TABLE feedback (
    feedback_id BIGINT AUTO_INCREMENT PRIMARY KEY,
    user_id BIGINT NOT NULL,
    rating INT CHECK (rating BETWEEN 1 AND 5),
    feedback_message TEXT NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT fk_feedback_user
        FOREIGN KEY (user_id)
        REFERENCES users(user_id)
        ON DELETE CASCADE
);

-- ===========================================
-- LOGS TABLE
-- ===========================================

CREATE TABLE logs (
    log_id BIGINT AUTO_INCREMENT PRIMARY KEY,
    user_id BIGINT,
    log_level ENUM('INFO','WARNING','ERROR') NOT NULL,
    action VARCHAR(255) NOT NULL,
    description TEXT,
    ip_address VARCHAR(45),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT fk_logs_user
        FOREIGN KEY (user_id)
        REFERENCES users(user_id)
        ON DELETE SET NULL
);

-- ===========================================
-- INDEXES
-- ===========================================

CREATE INDEX idx_user_email
ON users(email);

CREATE INDEX idx_translation_user
ON translation_history(user_id);

CREATE INDEX idx_feedback_user
ON feedback(user_id);

CREATE INDEX idx_logs_user
ON logs(user_id);