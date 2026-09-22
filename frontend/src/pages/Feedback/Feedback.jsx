import { useEffect, useState } from "react";

import {
  getMyFeedback,
  submitFeedback,
  updateFeedback,
  deleteFeedback,
} from "../../services/feedbackService";

const Feedback = () => {
  const [rating, setRating] = useState(0);
  const [comment, setComment] = useState("");

  const [feedback, setFeedback] = useState([]);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);

  const [editingId, setEditingId] = useState(null);

  const fetchFeedback = async () => {
    try {
      setLoading(true);

      const response = await getMyFeedback();

      console.log("Feedback API Response:", response);

      if (response.success) {
        setFeedback(response.data || []);
      } else {
        console.error(
          "Failed to fetch feedback:",
          response.message
        );
      }
    } catch (error) {
      console.error("Feedback Fetch Error:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchFeedback();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (rating < 1 || rating > 5) {
      alert("Please select a rating between 1 and 5.");
      return;
    }

    if (!comment.trim()) {
      alert("Please enter your feedback.");
      return;
    }

    if (comment.trim().length < 5) {
      alert("Feedback must be at least 5 characters.");
      return;
    }

    try {
      setSubmitting(true);

      let response;

      if (editingId) {
        response = await updateFeedback(editingId, {
          rating,
          comment: comment.trim(),
        });
      } else {
        response = await submitFeedback({
          rating,
          comment: comment.trim(),
        });
      }

      console.log("Feedback Submit Response:", response);

      if (response.success) {
        alert(
          editingId
            ? "Feedback updated successfully."
            : "Feedback submitted successfully."
        );

        setRating(0);
        setComment("");
        setEditingId(null);

        await fetchFeedback();
      } else {
        alert(
          response.message ||
            "Unable to submit feedback."
        );
      }
    } catch (error) {
      console.error("Feedback Submit Error:", error);

      alert(
        error.response?.data?.message ||
          "Unable to submit feedback."
      );
    } finally {
      setSubmitting(false);
    }
  };

  const handleEdit = (item) => {
    setEditingId(item.id);
    setRating(item.rating);
    setComment(item.comment || "");

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  const handleCancelEdit = () => {
    setEditingId(null);
    setRating(0);
    setComment("");
  };

  const handleDelete = async (id) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this feedback?"
    );

    if (!confirmed) return;

    try {
      const response = await deleteFeedback(id);

      console.log("Delete Feedback Response:", response);

      if (response.success) {
        setFeedback((prev) =>
          prev.filter((item) => item.id !== id)
        );

        if (editingId === id) {
          handleCancelEdit();
        }

        alert("Feedback deleted successfully.");
      } else {
        alert(
          response.message ||
            "Unable to delete feedback."
        );
      }
    } catch (error) {
      console.error("Delete Feedback Error:", error);

      alert(
        error.response?.data?.message ||
          "Unable to delete feedback."
      );
    }
  };

  return (
    <div style={{ padding: "30px" }}>
      <h1>Feedback</h1>

      <form onSubmit={handleSubmit}>
        <div style={{ marginBottom: "20px" }}>
          <h3>
            {editingId
              ? "Update Feedback"
              : "Give Your Feedback"}
          </h3>

          <div>
            {[1, 2, 3, 4, 5].map((star) => (
              <button
                key={star}
                type="button"
                onClick={() => setRating(star)}
                style={{
                  fontSize: "28px",
                  background: "none",
                  border: "none",
                  cursor: "pointer",
                  color:
                    star <= rating
                      ? "#f59e0b"
                      : "#ccc",
                }}
              >
                ★
              </button>
            ))}
          </div>
        </div>

        <div style={{ marginBottom: "20px" }}>
          <textarea
            value={comment}
            onChange={(e) =>
              setComment(e.target.value)
            }
            placeholder="Write your feedback..."
            rows={5}
            maxLength={1000}
            style={{
              width: "100%",
              maxWidth: "600px",
              padding: "12px",
              resize: "vertical",
            }}
          />
        </div>

        <button
          type="submit"
          disabled={submitting}
        >
          {submitting
            ? "Submitting..."
            : editingId
            ? "Update Feedback"
            : "Submit Feedback"}
        </button>

        {editingId && (
          <button
            type="button"
            onClick={handleCancelEdit}
            style={{ marginLeft: "10px" }}
          >
            Cancel
          </button>
        )}
      </form>

      <hr
        style={{
          margin: "30px 0",
        }}
      />

      <h2>My Feedback</h2>

      {loading ? (
        <p>Loading feedback...</p>
      ) : feedback.length === 0 ? (
        <p>No feedback submitted yet.</p>
      ) : (
        feedback.map((item) => (
          <div
            key={item.id}
            style={{
              border: "1px solid #ddd",
              padding: "15px",
              marginBottom: "15px",
              borderRadius: "8px",
            }}
          >
            <div>
              <strong>
                {"★".repeat(item.rating)}
                {"☆".repeat(5 - item.rating)}
              </strong>
            </div>

            <p>{item.comment}</p>

            <small>
              {item.createdAt
                ? new Date(
                    item.createdAt
                  ).toLocaleString()
                : ""}
            </small>

            <div style={{ marginTop: "10px" }}>
              <button
                type="button"
                onClick={() => handleEdit(item)}
              >
                Edit
              </button>

              <button
                type="button"
                onClick={() =>
                  handleDelete(item.id)
                }
                style={{ marginLeft: "10px" }}
              >
                Delete
              </button>
            </div>
          </div>
        ))
      )}
    </div>
  );
};

export default Feedback;