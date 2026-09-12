import {
  Clock,
  CheckCircle2,
  Search,
  Trash2,
  Target,
  History as HistoryIcon,
  ArrowLeft,
} from "lucide-react";

import { useState } from "react";
import { useNavigate } from "react-router-dom";

import "./History.css";

/* =========================================================
   TEMPORARY DATA

   BACKEND API:
   Friend ke history API connect hone ke baad ye dummy data
   remove karke API se history data fetch karenge.
========================================================= */

const historyData = [
  {
    id: 1,
    text: "Hello",
    translation: "नमस्ते",
    confidence: "98%",
    time: "Just now",
  },
  {
    id: 2,
    text: "Thank You",
    translation: "धन्यवाद",
    confidence: "95%",
    time: "2 hours ago",
  },
  {
    id: 3,
    text: "Good Morning",
    translation: "सुप्रभात",
    confidence: "97%",
    time: "Yesterday",
  },
];

const History = () => {
  const navigate = useNavigate();

  const [search, setSearch] = useState("");
  const [history, setHistory] = useState(historyData);

  /* =========================================================
     SEARCH
  ========================================================== */

  const filteredHistory = history.filter((item) =>
    item.text.toLowerCase().includes(search.toLowerCase())
  );

  /* =========================================================
     CLEAR HISTORY

     BACKEND API:
     Yaha baad mein DELETE /history API connect karenge.
  ========================================================== */

  const clearHistory = () => {
    setHistory([]);
  };

  /* =========================================================
     AVERAGE CONFIDENCE
  ========================================================== */

  const averageConfidence =
    history.length > 0
      ? (
          history.reduce(
            (total, item) =>
              total + parseFloat(item.confidence),
            0
          ) / history.length
        ).toFixed(1) + "%"
      : "0%";

  return (
    <main className="history-page">

      {/* =====================================================
          MAIN CONTAINER
      ====================================================== */}

      <div className="history-container">

        {/* ===================================================
            HEADER
        ==================================================== */}

        <section className="history-header">

          <div className="history-header-left">

            <div className="history-header-icon">
              <Clock size={26} />
            </div>

            <div>

              <p className="history-eyebrow">
                Recognition Records
              </p>

              <h1 className="history-title">
                Recognition History
              </h1>

              <p className="history-subtitle">
                View and manage your previous sign language
                recognition results.
              </p>

            </div>

          </div>


          {/* ================= HEADER ACTIONS ================= */}

          <div className="history-header-actions">

            {/* Back to Dashboard */}

            <button
              type="button"
              onClick={() => navigate("/dashboard")}
              className="history-back-button"
            >
              <ArrowLeft size={17} />

              <span>
                Back to Dashboard
              </span>
            </button>


            {/* Clear History */}

            <button
              onClick={clearHistory}
              disabled={history.length === 0}
              className="clear-history-btn"
            >
              <Trash2 size={18} />

              <span>
                Clear History
              </span>
            </button>

          </div>

        </section>


        {/* ===================================================
            STAT CARDS
        ==================================================== */}

        <section className="history-stats">

          {/* Total */}

          <div className="history-stat-card">

            <div className="history-stat-content">

              <p className="history-stat-label">
                Total Recognitions
              </p>

              <h2 className="history-stat-value">
                {history.length}
              </h2>

              <p className="history-stat-description">
                Recorded sign recognitions
              </p>

            </div>

            <div className="history-stat-icon history-stat-icon-cyan">
              <HistoryIcon size={22} />
            </div>

          </div>


          {/* Confidence */}

          <div className="history-stat-card">

            <div className="history-stat-content">

              <p className="history-stat-label">
                Average Confidence
              </p>

              <h2 className="history-stat-value">
                {averageConfidence}
              </h2>

              <p className="history-stat-description">
                Average recognition accuracy
              </p>

            </div>

            <div className="history-stat-icon history-stat-icon-green">
              <Target size={22} />
            </div>

          </div>

        </section>


        {/* ===================================================
            SEARCH
        ==================================================== */}

        <section className="history-search-section">

          <div className="history-search-wrapper">

            <Search
              size={20}
              className="history-search-icon"
            />

            <input
              type="text"
              placeholder="Search recognized signs..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="history-search-input"
            />

          </div>

        </section>


        {/* ===================================================
            HISTORY LIST
        ==================================================== */}

        <section className="history-list-card">

          {/* List Header */}

          <div className="history-list-header">

            <div>

              <h2>
                Recent Recognitions
              </h2>

              <p>
                Your latest sign language recognition activity
              </p>

            </div>

            <span className="history-count">
              {filteredHistory.length} Results
            </span>

          </div>


          {/* =================================================
              HISTORY ITEMS
          ================================================== */}

          {filteredHistory.length > 0 ? (

            <div className="history-items">

              {filteredHistory.map((item) => (

                <div
                  key={item.id}
                  className="history-item"
                >

                  {/* Left */}

                  <div className="history-item-left">

                    <div className="history-success-icon">
                      <CheckCircle2 size={21} />
                    </div>

                    <div className="history-item-info">

                      <h3>
                        {item.text}
                      </h3>

                      <p>
                        Translation:

                        <span>
                          {item.translation}
                        </span>
                      </p>

                    </div>

                  </div>


                  {/* Right */}

                  <div className="history-item-right">

                    <div className="history-confidence">

                      <strong>
                        {item.confidence}
                      </strong>

                      <span>
                        Confidence
                      </span>

                    </div>


                    <div className="history-time">

                      <strong>
                        {item.time}
                      </strong>

                      <span>
                        Recognition time
                      </span>

                    </div>

                  </div>

                </div>

              ))}

            </div>

          ) : (

            /* =================================================
               EMPTY STATE
            ================================================== */

            <div className="history-empty">

              <div className="history-empty-icon">
                <Clock size={42} />
              </div>

              <h2>
                No Recognition History
              </h2>

              <p>
                {search
                  ? "No recognition matches your search."
                  : "Your recognized signs will appear here."
                }
              </p>

            </div>

          )}

        </section>


        {/* Bottom Space */}

        <div className="history-bottom-space" />

      </div>

    </main>
  );
};

export default History;