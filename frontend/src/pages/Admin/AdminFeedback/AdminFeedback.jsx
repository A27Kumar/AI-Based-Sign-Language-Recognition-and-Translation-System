import {
  Search,
  MessageSquareText,
  CheckCircle2,
  XCircle,
  Eye,
  Trash2,
} from "lucide-react";

import { useEffect, useMemo, useState } from "react";

import {
  getAllFeedback,
  deleteAdminFeedback,
} from "../../../services/adminService";

import "./AdminFeedback.css";

const AdminFeedback = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [typeFilter, setTypeFilter] = useState("All");
  const [feedbackList, setFeedbackList] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [selectedFeedback, setSelectedFeedback] = useState(null);

useEffect(() => {
  const loadFeedback = async () => {
    try {
      setLoading(true);
      setError("");

      const data = await getAllFeedback();
      setFeedbackList(Array.isArray(data) ? data : []);
    } catch (err) {
      console.error("Feedback loading error:", err);
      setError(
        err.response?.data?.message ||
          err.message ||
          "Failed to load feedback."
      );
    } finally {
      setLoading(false);
    }
  };

  loadFeedback();
}, []);


const handleDeleteFeedback = async (feedback) => {
  const confirmed = window.confirm(
    `Are you sure you want to delete feedback from ${
      feedback.userName || feedback.userEmail || "this user"
    }?`
  );

  if (!confirmed) return;

  try {
    await deleteAdminFeedback(feedback.id);

    setFeedbackList((previous) =>
      previous.filter((item) => item.id !== feedback.id)
    );

    if (selectedFeedback?.id === feedback.id) {
      setSelectedFeedback(null);
    }
  } catch (err) {
    console.error("Feedback deletion error:", err);

    window.alert(
      err.response?.data?.message ||
        err.message ||
        "Failed to delete feedback."
    );
  }
};


 const filteredFeedback = useMemo(() => {
  const search = searchTerm.toLowerCase();

  return feedbackList.filter((feedback) => {
    const matchesSearch =
      (feedback.userName || "").toLowerCase().includes(search) ||
      (feedback.userEmail || "").toLowerCase().includes(search) ||
      (feedback.comment || "").toLowerCase().includes(search);

    const matchesType =
      typeFilter === "All" ||
      String(feedback.rating) === typeFilter;

    return matchesSearch && matchesType;
  });
}, [feedbackList, searchTerm, typeFilter]);

  return (
    <div className="admin-feedback-page">

      {/* ================================
          HEADER
      ================================ */}

      <div className="admin-feedback-header">

        <div>
          <p className="admin-feedback-eyebrow">
            FEEDBACK MANAGEMENT
          </p>

          <h1>
            Feedback
          </h1>

          <p>
            Review user feedback and monitor recognition quality.
          </p>
        </div>

      </div>


      {/* ================================
          SUMMARY CARDS
      ================================ */}

      <div className="admin-feedback-summary">

        <div className="admin-feedback-summary-card">

          <div className="admin-feedback-summary-icon">
            <MessageSquareText size={18} />
          </div>

          <div>
            <span>
              Total Feedback
            </span>
            
            <strong>{feedbackList.length}</strong>
            
          </div>

        </div>


        <div className="admin-feedback-summary-card">
          <div className="admin-feedback-summary-icon success">
        <CheckCircle2 size={18} />
           </div>

     <div>
          <span>4–5 Star Ratings</span>
        <strong>
          {
           feedbackList.filter(
              (feedback) => Number(feedback.rating) >= 4
             ).length
         }
        </strong>
      </div>
     </div>


        <div className="admin-feedback-summary-card">
  <div className="admin-feedback-summary-icon error">
    <XCircle size={18} />
  </div>

  <div>
    <span>1–2 Star Ratings</span>
    <strong>
      {
        feedbackList.filter(
          (feedback) => Number(feedback.rating) <= 2
        ).length
      }
    </strong>
  </div>
</div>

      </div>


      {/* ================================
          MAIN PANEL
      ================================ */}

      <section className="admin-feedback-panel">

        {/* Toolbar */}

        <div className="admin-feedback-toolbar">

          {/* Search */}

          <div className="admin-feedback-search">

            <Search size={16} />

            <input
              type="text"
              placeholder="Search user, email or comment..."
              value={searchTerm}
              onChange={(event) =>
                setSearchTerm(event.target.value)
              }
            />

          </div>


          {/* Filter */}

          <select
            value={typeFilter}
            onChange={(event) =>
              setTypeFilter(event.target.value)
            }
            className="admin-feedback-filter"
          >
            <option value="All">All Feedback</option>
            <option value="5">5 Star</option>
            <option value="4">4 Star</option>
            <option value="3">3 Star</option>
            <option value="2">2 Star</option>
            <option value="1">1 Star</option>

          </select>

        </div>


        {/* ================================
            TABLE
        ================================ */}

        <div className="admin-feedback-table-wrapper">

          <table className="admin-feedback-table">

            <thead>

              <tr>
                  <th>User</th>
                  <th>Rating</th>
                  <th>Comment</th>
                  <th>Submitted At</th>
                  <th>Action</th>
             </tr>

            </thead>

            <tbody>
  {loading ? (
    <tr>
      <td colSpan="5" className="admin-feedback-empty">
        Loading feedback...
      </td>
    </tr>
  ) : error ? (
    <tr>
      <td colSpan="5" className="admin-feedback-empty">
        {error}
      </td>
    </tr>
  ) : filteredFeedback.length > 0 ? (
    filteredFeedback.map((feedback) => (
      <tr key={feedback.id}>
        <td>
          <div className="admin-feedback-user">
            <div className="admin-feedback-avatar">
              {(feedback.userName || feedback.userEmail || "U")
                .charAt(0)
                .toUpperCase()}
            </div>

            <div>
              <strong>{feedback.userName || "Unknown User"}</strong>
              <span>{feedback.userEmail || "No email"}</span>
            </div>
          </div>
        </td>

        <td>
          <span className="admin-feedback-sign">
            {feedback.rating ?? "N/A"} / 5
          </span>
        </td>

        <td>
          <span className="admin-feedback-message">
            {feedback.comment || "No comment"}
          </span>
        </td>

        <td>
          <span className="admin-feedback-time">
            {feedback.createdAt
              ? new Date(feedback.createdAt).toLocaleString()
              : "N/A"}
          </span>
        </td>

        
<td>
  <div className="admin-feedback-actions">
    <button
      type="button"
      className="admin-feedback-view"
      title="View Feedback"
      onClick={() => setSelectedFeedback(feedback)}
    >
      <Eye size={15} />
    </button>

    <button
      type="button"
      className="admin-feedback-delete"
      title="Delete Feedback"
      onClick={() => handleDeleteFeedback(feedback)}
    >
      <Trash2 size={15} />
    </button>
  </div>
</td>

      </tr>
    ))
  ) : (
    <tr>
      <td colSpan="5" className="admin-feedback-empty">
        No feedback found.
      </td>
    </tr>
  )}
</tbody>

          </table>

        </div>


        {/* ================================
            FOOTER
        ================================ */}

        <div className="admin-feedback-footer">

          <span>
               Showing {filteredFeedback.length} of {feedbackList.length} feedback entries
          </span>

        </div>

        {selectedFeedback && (
  <div className="admin-feedback-modal-overlay">
    <div className="admin-feedback-modal">
      <h2>Feedback Details</h2>

      <p>
        <strong>User:</strong>{" "}
        {selectedFeedback.userName || "Unknown User"}
      </p>

      <p>
        <strong>Email:</strong>{" "}
        {selectedFeedback.userEmail || "N/A"}
      </p>

      <p>
        <strong>Rating:</strong>{" "}
        {selectedFeedback.rating ?? "N/A"} / 5
      </p>

      <p>
        <strong>Comment:</strong>{" "}
        {selectedFeedback.comment || "No comment"}
      </p>

      <p>
        <strong>Submitted:</strong>{" "}
        {selectedFeedback.createdAt
          ? new Date(selectedFeedback.createdAt).toLocaleString()
          : "N/A"}
      </p>

      <button
        type="button"
        onClick={() => setSelectedFeedback(null)}
      >
        Close
      </button>
    </div>
  </div>
)}

      </section>

    </div>
  );
};

export default AdminFeedback;