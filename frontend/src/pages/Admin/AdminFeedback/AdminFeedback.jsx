import {
  Search,
  MessageSquareText,
  CheckCircle2,
  XCircle,
  Eye,
} from "lucide-react";

import { useMemo, useState } from "react";

import { recentFeedback } from "../../../data/adminDummyData";

import "./AdminFeedback.css";

const AdminFeedback = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [typeFilter, setTypeFilter] = useState("All");

  const filteredFeedback = useMemo(() => {
    return recentFeedback.filter((feedback) => {
      const search = searchTerm.toLowerCase();

      const matchesSearch =
        feedback.user.toLowerCase().includes(search) ||
        feedback.sign.toLowerCase().includes(search) ||
        feedback.message.toLowerCase().includes(search);

      const matchesType =
        typeFilter === "All" ||
        feedback.type === typeFilter;

      return matchesSearch && matchesType;
    });
  }, [searchTerm, typeFilter]);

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

            <strong>
              {recentFeedback.length}
            </strong>
          </div>

        </div>


        <div className="admin-feedback-summary-card">

          <div className="admin-feedback-summary-icon success">
            <CheckCircle2 size={18} />
          </div>

          <div>
            <span>
              Correct
            </span>

            <strong>
              {
                recentFeedback.filter(
                  (feedback) => feedback.type === "Correct"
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
            <span>
              Incorrect
            </span>

            <strong>
              {
                recentFeedback.filter(
                  (feedback) => feedback.type === "Incorrect"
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
              placeholder="Search user, sign or feedback..."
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
            <option value="All">
              All Feedback
            </option>

            <option value="Correct">
              Correct
            </option>

            <option value="Incorrect">
              Incorrect
            </option>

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
                <th>Recognized Sign</th>
                <th>Confidence</th>
                <th>Feedback</th>
                <th>Message</th>
                <th>Time</th>
                <th>Action</th>
              </tr>

            </thead>

            <tbody>

              {filteredFeedback.length > 0 ? (

                filteredFeedback.map((feedback) => (

                  <tr key={feedback.id}>

                    {/* USER */}

                    <td>

                      <div className="admin-feedback-user">

                        <div className="admin-feedback-avatar">
                          {feedback.user.charAt(0)}
                        </div>

                        <div>

                          <strong>
                            {feedback.user}
                          </strong>

                          <span>
                            User ID #{feedback.userId}
                          </span>

                        </div>

                      </div>

                    </td>


                    {/* SIGN */}

                    <td>

                      <span className="admin-feedback-sign">
                        {feedback.sign}
                      </span>

                    </td>


                    {/* CONFIDENCE */}

                    <td>

                      <div className="admin-feedback-confidence">

                        <div className="admin-feedback-confidence-track">

                          <div
                            className="admin-feedback-confidence-fill"
                            style={{
                              width: `${feedback.confidence}%`,
                            }}
                          />

                        </div>

                        <span>
                          {feedback.confidence}%
                        </span>

                      </div>

                    </td>


                    {/* FEEDBACK TYPE */}

                    <td>

                      <span
                        className={`admin-feedback-type ${
                          feedback.type.toLowerCase()
                        }`}
                      >

                        {feedback.type === "Correct" ? (
                          <CheckCircle2 size={13} />
                        ) : (
                          <XCircle size={13} />
                        )}

                        {feedback.type}

                      </span>

                    </td>


                    {/* MESSAGE */}

                    <td>

                      <span className="admin-feedback-message">
                        {feedback.message}
                      </span>

                    </td>


                    {/* TIME */}

                    <td>

                      <span className="admin-feedback-time">
                        {feedback.time}
                      </span>

                    </td>


                    {/* ACTION */}

                    <td>

                      <button
                        type="button"
                        className="admin-feedback-view"
                        title="View Feedback"
                      >
                        <Eye size={15} />
                      </button>

                    </td>

                  </tr>

                ))

              ) : (

                <tr>

                  <td
                    colSpan="7"
                    className="admin-feedback-empty"
                  >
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
            Showing {filteredFeedback.length} of{" "}
            {recentFeedback.length} feedback entries
          </span>

        </div>

      </section>

    </div>
  );
};

export default AdminFeedback;