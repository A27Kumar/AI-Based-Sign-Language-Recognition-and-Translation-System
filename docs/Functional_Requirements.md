# Functional Requirements

## FR-1: User Registration

* The system shall allow new users to create an account.
* The system shall validate user information before registration.
* The system shall store user details securely in the database.

---

## FR-2: User Authentication

* The system shall allow registered users to log in using valid credentials.
* The system shall provide secure authentication using JWT.
* The system shall allow users to log out securely.

---

## FR-3: Real-Time Sign Language Recognition

* The system shall access the user's webcam with permission.
* The system shall detect hand landmarks using MediaPipe/OpenCV.
* The system shall recognize supported sign language gestures in real time.

---

## FR-4: Sign-to-Text Translation

* The system shall convert recognized sign language gestures into readable text.
* The translated text shall be displayed instantly on the user interface.

---

## FR-5: Text-to-Speech Conversion

* The system shall convert translated text into speech.
* The user shall be able to replay the generated speech.

---

## FR-6: Translation History

* The system shall store previous translations.
* Users shall be able to view their translation history.
* Users shall be able to delete individual or all history records.

---

## FR-7: User Profile Management

* Users shall be able to view and update their profile information.
* Users shall be able to change their password.

---

## FR-8: Feedback Management

* Users shall be able to submit feedback about the application.
* The system shall store feedback for administrator review.

---

## FR-9: Admin Module

* The administrator shall be able to manage users.
* The administrator shall be able to view feedback.
* The administrator shall be able to monitor system logs.

---

## FR-10: Notification System

* The system shall notify users of successful operations such as login, registration, and profile updates.
* The system shall display error messages when operations fail.

---

## FR-11: API Communication

* The Spring Boot backend shall communicate with the Python AI service using REST APIs.
* The backend shall process AI responses and return results to the frontend.

---

## FR-12: Cloud Deployment

* The system shall be deployable using Docker containers.
* The system shall support deployment on AWS.
* The application shall be accessible through a web URL after deployment.

---

