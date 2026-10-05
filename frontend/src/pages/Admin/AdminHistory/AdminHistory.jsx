import {
  Search,
  History,
  Eye,
  CalendarDays,
  Activity,
  BadgeCheck,
} from "lucide-react";

import { useMemo, useState } from "react";

import { adminHistory } from "../../../data/adminDummyData";

import "./AdminHistory.css";

const AdminHistory = () => {
  const [searchTerm, setSearchTerm] = useState("");

  const filteredHistory = useMemo(() => {
    const search = searchTerm.toLowerCase();

    return adminHistory.filter((item) => {
      return (
        item.user.toLowerCase().includes(search) ||
        item.email.toLowerCase().includes(search) ||
        item.sign.toLowerCase().includes(search)
      );
    });
  }, [searchTerm]);

  const averageConfidence =
    adminHistory.reduce((sum, item) => sum + item.confidence, 0) /
    adminHistory.length;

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
            <strong>{adminHistory.length}</strong>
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
              {
                adminHistory.filter(
                  (item) => item.date === "04 Oct 2026"
                ).length
              }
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
              {filteredHistory.length > 0 ? (
                filteredHistory.map((item) => (
                  <tr key={item.id}>
                    <td>
                      <div className="admin-history-user">
                        <div className="admin-history-avatar">
                          {item.user.charAt(0)}
                        </div>

                        <div>
                          <strong>{item.user}</strong>
                          <span>{item.email}</span>
                        </div>
                      </div>
                    </td>

                    <td>
                      <span className="admin-history-sign">
                        {item.sign}
                      </span>
                    </td>

                    <td>
                      <div className="admin-history-confidence">
                        <div className="admin-history-confidence-track">
                          <div
                            className="admin-history-confidence-fill"
                            style={{
                              width: `${item.confidence}%`,
                            }}
                          />
                        </div>

                        <span>{item.confidence}%</span>
                      </div>
                    </td>

                    <td>
                      <div className="admin-history-date">
                        <CalendarDays size={14} />
                        {item.date}
                      </div>
                    </td>

                    <td>
                      <span className="admin-history-time">
                        {item.time}
                      </span>
                    </td>

                    <td>
                      <button
                        type="button"
                        className="admin-history-view"
                        title="View Recognition"
                      >
                        <Eye size={15} />
                      </button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td
                    colSpan="6"
                    className="admin-history-empty"
                  >
                    No recognition history found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        <div className="admin-history-footer">
          <span>
            Showing {filteredHistory.length} of{" "}
            {adminHistory.length} records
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