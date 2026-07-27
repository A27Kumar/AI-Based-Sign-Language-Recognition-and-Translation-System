# Database Design

## 1. Users Table

| Column | Data Type | Constraints |
|---------|-----------|------------|
| user_id | BIGINT | Primary Key, Auto Increment |
| full_name | VARCHAR(100) | NOT NULL |
| email | VARCHAR(100) | UNIQUE, NOT NULL |
| password | VARCHAR(255) | NOT NULL |
| role | ENUM('USER','ADMIN') | NOT NULL |
| profile_image | VARCHAR(255) | NULL |
| created_at | TIMESTAMP | DEFAULT CURRENT_TIMESTAMP |
| updated_at | TIMESTAMP | DEFAULT CURRENT_TIMESTAMP |

---

## 2. Translation_History Table

| Column | Data Type | Constraints |
|---------|-----------|------------|
| history_id | BIGINT | Primary Key, Auto Increment |
| user_id | BIGINT | Foreign Key → Users.user_id |
| recognized_sign | TEXT | NOT NULL |
| translated_text | TEXT | NOT NULL |
| confidence_score | DECIMAL(5,2) | NULL |
| processing_time_ms | INT | NULL |
| created_at | TIMESTAMP | DEFAULT CURRENT_TIMESTAMP |

---

## 3. Feedback Table

| Column | Data Type | Constraints |
|---------|-----------|------------|
| feedback_id | BIGINT | Primary Key, Auto Increment |
| user_id | BIGINT | Foreign Key → Users.user_id |
| rating | INT | CHECK (rating BETWEEN 1 AND 5) |
| feedback_message | TEXT | NOT NULL |
| created_at | TIMESTAMP | DEFAULT CURRENT_TIMESTAMP |

---

## 4. Logs Table

| Column | Data Type | Constraints |
|---------|-----------|------------|
| log_id | BIGINT | Primary Key, Auto Increment |
| user_id | BIGINT | Foreign Key → Users.user_id (Nullable) |
| log_level | ENUM('INFO','WARNING','ERROR') | NOT NULL |
| action | VARCHAR(255) | NOT NULL |
| description | TEXT | NULL |
| ip_address | VARCHAR(45) | NULL |
| created_at | TIMESTAMP | DEFAULT CURRENT_TIMESTAMP |

---

# Relationships

- One User can have many Translation History records.
- One User can submit many Feedback entries.
- One User can generate many Log records.

## Relationship Summary

Users (1)
├──< Translation_History
├──< Feedback
└──< Logs
