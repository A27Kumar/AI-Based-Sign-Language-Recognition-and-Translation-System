# Non-Functional Requirements

## NFR-1: Performance

* The system shall recognize sign language gestures in real time with a response time of **less than 2 seconds** under normal conditions.
* The application shall support multiple user requests without significant performance degradation.

---

## NFR-2: Security

* User passwords shall be securely encrypted before storage.
* The system shall use **JWT-based authentication** for secure access.
* Only authenticated users shall access protected features.
* User data shall be transmitted securely using HTTPS after deployment.

---

## NFR-3: Reliability

* The system shall provide consistent and accurate translation results.
* The application shall recover gracefully from unexpected errors without data loss.

---

## NFR-4: Availability

* The deployed application shall be accessible whenever the cloud server is operational.
* Regular backups shall be maintained for important user data and translation history.

---

## NFR-5: Scalability

* The system shall support future enhancements such as additional sign language datasets and multilingual translation.
* The architecture shall allow the AI model to be upgraded without major changes to the frontend or backend.

---

## NFR-6: Usability

* The application shall have a simple, intuitive, and accessible user interface.
* Users shall be able to perform sign recognition with minimal training.

---

## NFR-7: Maintainability

* The project shall follow a modular architecture to simplify maintenance.
* Source code shall be properly documented and organized using coding standards.
* Version control shall be managed using Git and GitHub.

---

## NFR-8: Compatibility

* The application shall support modern web browsers.
* The backend shall be compatible with Java 21 and MySQL.
* The AI service shall communicate with the backend using REST APIs.

---

## NFR-9: Portability

* The application shall support deployment using Docker containers.
* The complete system shall be deployable on cloud platforms such as AWS.

---

## NFR-10: Accuracy

* The AI model shall achieve a high recognition accuracy for supported sign language gestures under proper lighting and camera conditions.
* The system shall clearly indicate when a gesture cannot be confidently recognized.

---


