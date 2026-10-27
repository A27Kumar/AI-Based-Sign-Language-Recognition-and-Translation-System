import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import axios from "axios";
import {
  ArrowLeft,
  CheckCircle2,
  MessageSquareText,
  Send,
  Target,
  XCircle,
} from "lucide-react";

import "./Feedback.css";

const Feedback = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const recognizedText =
    location.state?.recognizedText || "Unknown";

  const confidence =
    location.state?.confidence || "--";

  const [isCorrect, setIsCorrect] = useState(null);
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);

  
const [submitting, setSubmitting] = useState(false);

const handleSubmit = async (event) => {
  event.preventDefault();

  if (isCorrect === null) {
    alert("Please tell us whether the recognition was correct.");
    return;
  }

  try {
    setSubmitting(true);

    const token = localStorage.getItem("token");

    if (!token) {
      alert("Please log in before submitting feedback.");
      return;
    }

    // Backend currently accepts rating and comment.
    const rating = isCorrect ? 5 : 1;

    await axios.post(
      "http://localhost:8080/api/feedback",
      {
        rating,
        comment: message.trim()
          ? `${isCorrect ? "Correct" : "Incorrect"} recognition. ${message.trim()}`
          : `${isCorrect ? "Correct" : "Incorrect"} recognition.`,
      },
      {
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
      }
    );

    setSubmitted(true);
  } catch (err) {
    console.error("Feedback submission error:", err);
    alert(
      err.response?.data?.message ||
      "Failed to submit feedback. Please try again."
    );
  } finally {
    setSubmitting(false);
  }
};


  if (submitted) {
    return (
      <main className="feedback-page">
        <div className="feedback-container">

          <section className="feedback-success-card">

            <div className="feedback-success-icon">
              <CheckCircle2 size={30} />
            </div>

            <p className="feedback-eyebrow">
              Indian Sign Language System
            </p>

            <h1>
              Thank You for Your Feedback
            </h1>

            <p className="feedback-success-text">
              Your feedback has been recorded successfully.
              It will help us improve the recognition experience.
            </p>

            <button
              type="button"
              onClick={() => navigate("/recognition")}
              className="feedback-primary-button"
            >
              <ArrowLeft size={17} />
              <span>Back to Recognition</span>
            </button>

          </section>

        </div>
      </main>
    );
  }

  return (
    <main className="feedback-page">

      <div className="feedback-container">

        {/* HEADER */}

        <section className="feedback-header">

          <button
            type="button"
            onClick={() => navigate("/recognition")}
            className="feedback-back-button"
          >
            <ArrowLeft size={17} />
            <span>Back to Recognition</span>
          </button>

          <div className="feedback-header-content">

            <div className="feedback-header-icon">
              <MessageSquareText size={22} />
            </div>

            <div>
              <p className="feedback-eyebrow">
                Indian Sign Language System
              </p>

              <h1>
                Recognition Feedback
              </h1>

              <p>
                Help us improve the accuracy of Indian Sign
                Language recognition.
              </p>
            </div>

          </div>

        </section>


        {/* RECOGNITION SUMMARY */}

        <section className="feedback-recognition-card">

          <div className="feedback-card-heading">

            <div>
              <h2>
                Recognition Result
              </h2>

              <p>
                Details of the recognition you are reviewing.
              </p>
            </div>

          </div>


          <div className="feedback-result-grid">

            <div className="feedback-result-item">

              <span>
                Recognized Sign
              </span>

              <strong>
                {recognizedText}
              </strong>

            </div>


            <div className="feedback-result-item">

              <div className="feedback-result-label">
                <Target size={15} />
                <span>Confidence</span>
              </div>

              <strong>
                {confidence}
              </strong>

            </div>

          </div>

        </section>


        {/* FEEDBACK FORM */}

        <form
          className="feedback-form-card"
          onSubmit={handleSubmit}
        >

          <div className="feedback-card-heading">

            <div>
              <h2>
                Was this recognition correct?
              </h2>

              <p>
                Select an option and optionally tell us more.
              </p>
            </div>

          </div>


          {/* CORRECT / INCORRECT */}

          <div className="feedback-choice-grid">

            <button
              type="button"
              onClick={() => setIsCorrect(true)}
              className={`feedback-choice-button ${
                isCorrect === true
                  ? "feedback-choice-active-correct"
                  : ""
              }`}
            >
              <CheckCircle2 size={21} />

              <div>
                <strong>
                  Correct
                </strong>

                <span>
                  The recognized sign is correct.
                </span>
              </div>

            </button>


            <button
              type="button"
              onClick={() => setIsCorrect(false)}
              className={`feedback-choice-button ${
                isCorrect === false
                  ? "feedback-choice-active-incorrect"
                  : ""
              }`}
            >
              <XCircle size={21} />

              <div>
                <strong>
                  Incorrect
                </strong>

                <span>
                  The recognized sign is incorrect.
                </span>
              </div>

            </button>

          </div>


          {/* MESSAGE */}

          <div className="feedback-message-section">

            <label htmlFor="feedback-message">
              Additional Feedback
              <span>Optional</span>
            </label>

            <textarea
              id="feedback-message"
              value={message}
              onChange={(event) =>
                setMessage(event.target.value)
              }
              placeholder="Tell us what went wrong or share your experience..."
              rows={5}
            />

          </div>


          {/* SUBMIT */}

          <div className="feedback-form-footer">

            <p>
              Your feedback helps improve future recognition.
            </p>

            <button
  type="submit"
  className="feedback-submit-button"
  disabled={submitting}
>
  <Send size={17} />
  <span>
    {submitting ? "Submitting..." : "Submit Feedback"}
  </span>
</button>

          </div>

        </form>

      </div>

    </main>
  );
};

export default Feedback;