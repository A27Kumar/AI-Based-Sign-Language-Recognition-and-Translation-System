package com.signlanguage.backend.common.constants;

public final class AppConstants {

    private AppConstants() {
        // Prevent instantiation
    }

    /*
     * User Messages
     */
    public static final String USER_NOT_FOUND =
            "User not found.";

    public static final String EMAIL_ALREADY_EXISTS =
            "Email already exists.";

    public static final String INVALID_CREDENTIALS =
            "Invalid email or password.";

    public static final String INVALID_PASSWORD =
            "Current password is incorrect.";

    public static final String ACCOUNT_DISABLED =
            "User account is disabled.";

    /*
     * Translation Messages
     */
    public static final String TRANSLATION_NOT_FOUND =
            "Translation not found.";

    /*
     * Feedback Messages
     */
    public static final String FEEDBACK_NOT_FOUND =
            "Feedback not found.";

    /*
     * Authentication Messages
     */
    public static final String INVALID_TOKEN =
            "Invalid JWT token.";

    public static final String TOKEN_EXPIRED =
            "JWT token has expired.";

    public static final String UNAUTHORIZED =
            "Unauthorized access.";

    /*
     * General Messages
     */
    public static final String BAD_REQUEST =
            "Bad request.";

    public static final String INTERNAL_SERVER_ERROR =
            "Something went wrong. Please try again later.";

    public static final String ACCESS_DENIED =
            "Access denied.";

    public static final String VALIDATION_FAILED =
            "Validation failed.";
}