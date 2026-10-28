import {
  Search,
  History,
  Eye,
  CalendarDays,
  Activity,
  BadgeCheck,
  Trash2,
} from "lucide-react";

import { useEffect, useMemo, useState } from "react";

import {
  getAllTranslations,
  deleteAdminTranslation,
} from "../../../services/adminService";

import "./AdminHistory.css";

const AdminHistory = () => {
  const [searchTerm, setSearchTerm] = useState("");
const [translations, setTranslations] = useState([]);
const [loading, setLoading] = useState(true);
const [error, setError] = useState("");

useEffect(() => {
  const loadHistory = async () => {
    try {
      setLoading(true);
      setError("");

      const data = await getAllTranslations();
      setTranslations(Array.isArray(data) ? data : []);
    } catch (err) {
      console.error("History loading error:", err);
      setError(
        err.response?.data?.message ||
          err.message ||
          "Failed to load recognition history."
      );
    } finally {
      setLoading(false);
    }
  };

  loadHistory();
}, []);


const handleDeleteTranslation = async (item) => {
  const confirmed = window.confirm(
    `Delete this translation record?\nRecognized sign: ${
      item.recognizedText || "N/A"
    }`
  );

  if (!confirmed) return;

  try {
    await deleteAdminTranslation(item.id);

    setTranslations((previous) =>
      previous.filter((translation) => translation.id !== item.id)
    );
  } catch (err) {
    console.error("Translation deletion error:", err);

    window.alert(
      err.response?.data?.message ||
        err.message ||
        "Failed to delete translation."
    );
  }
};


  const filteredHistory = useMemo(() => {
  const search = searchTerm.toLowerCase();

  return translations.filter((item) =>
    [
      item.userName,
      item.userEmail,
      item.recognizedText,
      item.translatedText,
    ].some((value) =>
      String(value || "").toLowerCase().includes(search)
    )
  );
}, [translations, searchTerm]);

const averageConfidence =
  translations.length > 0
    ? translations.reduce(
        (sum, item) => sum + (Number(item.confidence) || 0),
        0
      ) / translations.length
    : 0;
    
const today = new Date().toDateString();

const todayRecords = translations.filter(
  (item) =>
    item.translatedAt &&
    new Date(item.translatedAt).toDateString() === today
).length;

  

  return (
    <div className="admin-history-page">
      <div className="admin-history-header">
        <div>
          <p className="admin-history-eyebrow">RECOGNITION MANAGEMENT</p>
          <h1>Recognition History</h1>
          <p>
            Review recognition activity and monitor user prediction records.
          </p>
        </div>
      </div>

      <div className="admin-history-summary">
        <div className="admin-history-summary-card">
          <div className="admin-history-summary-icon">
            <History size={18} />
          </div>

          <div>
            <span>Total Records</span>
            <strong>{translations.length}</strong>
          </div>
        </div>

        <div className="admin-history-summary-card">
          <div className="admin-history-summary-icon success">
            <BadgeCheck size={18} />
          </div>

          <div>
            <span>Average Confidence</span>
            <strong>{averageConfidence.toFixed(1)}%</strong>
          </div>
        </div>

        <div className="admin-history-summary-card">
          <div className="admin-history-summary-icon activity">
            <Activity size={18} />
          </div>

          <div>
            <span>Today's Records</span>
            <strong>
            {todayRecords}
            </strong>
          </div>
        </div>
      </div>

      <section className="admin-history-panel">
        <div className="admin-history-toolbar">
          <div className="admin-history-search">
            <Search size={16} />

            <input
              type="text"
              placeholder="Search user, email or recognized sign..."
              value={searchTerm}
              onChange={(event) => setSearchTerm(event.target.value)}
            />
          </div>
        </div>

        <div className="admin-history-table-wrapper">
          <table className="admin-history-table">
            <thead>
              <tr>
                <th>User</th>
                <th>Recognized Sign</th>
                <th>Confidence</th>
                <th>Date</th>
                <th>Time</th>
                <th>Action</th>
              </tr>
            </thead>

            <tbody>
             {loading ? (
  <tr>
    <td colSpan="6" className="admin-history-empty">
      Loading recognition history...
    </td>
  </tr>
) : error ? (
  <tr>
    <td colSpan="6" className="admin-history-empty">
      {error}
    </td>
  </tr>
) : filteredHistory.length > 0 ? (
  [...filteredHistory]
    .sort(
      (a, b) =>
        new Date(b.translatedAt || 0) -
        new Date(a.translatedAt || 0)
    )
    .map((item) => {
      const date = item.translatedAt
        ? new Date(item.translatedAt)
        : null;

      const userName =
        item.userName || item.userEmail || "Unknown";

      return (
        <tr key={item.id}>
          <td>
            <div className="admin-history-user">
              <div className="admin-history-avatar">
                {userName.charAt(0).toUpperCase()}
              </div>

              <div>
                <strong>{userName}</strong>
                <span>{item.userEmail || "N/A"}</span>
              </div>
            </div>
          </td>

          <td>
            <span className="admin-history-sign">
              {item.recognizedText || "N/A"}
            </span>
          </td>

          <td>
            <div className="admin-history-confidence">
              <div className="admin-history-confidence-track">
                <div
                  className="admin-history-confidence-fill"
                  style={{
                    width: `${Math.max(
                      0,
                      Math.min(100, Number(item.confidence) || 0)
                    )}%`,
                  }}
                />
              </div>

              <span>
                {Number(item.confidence || 0).toFixed(1)}%
              </span>
            </div>
          </td>

          <td>
            <div className="admin-history-date">
              <CalendarDays size={14} />
              {date ? date.toLocaleDateString() : "N/A"}
            </div>
          </td>

          <td>
            <span className="admin-history-time">
              {date
                ? date.toLocaleTimeString()
                : "N/A"}
            </span>
          </td>

          
<td>
  <div className="admin-history-actions">
    <button
      type="button"
      className="admin-history-view"
      title="View Recognition"
      onClick={() =>
        alert(
          `Recognized: ${item.recognizedText || "N/A"}\n` +
          `Translation: ${item.translatedText || "N/A"}\n` +
          `Language: ${item.language || "N/A"}`
        )
      }
    >
      <Eye size={15} />
    </button>

    <button
      type="button"
      className="admin-history-delete"
      title="Delete Translation"
      onClick={() => handleDeleteTranslation(item)}
    >
      <Trash2 size={15} />
    </button>
  </div>
</td>

        </tr>
      );
    })
) : (
  <tr>
    <td colSpan="6" className="admin-history-empty">
      No recognition history found.
    </td>
  </tr>
)}
            </tbody>
          </table>
        </div>

        <div className="admin-history-footer">
          <span>
           Showing {filteredHistory.length} of {translations.length} records
          </span>

          <div className="admin-history-pagination">
            <button type="button">Previous</button>
            <button type="button" className="active">
              1
            </button>
            <button type="button">Next</button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default AdminHistory;