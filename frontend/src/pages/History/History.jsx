import {
  Clock,
  CheckCircle2,
  Search,
  Trash2,
  Target,
  History as HistoryIcon,
} from "lucide-react";

import { useEffect, useState } from "react";

import {
  getTranslationHistory,
  clearTranslationHistory,
} from "../../services/historyService";

import "./History.css";

const History = () => {
  const [search, setSearch] = useState("");
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(true);

  // =========================================================
  // FETCH HISTORY
  // =========================================================

  useEffect(() => {
    const fetchHistory = async () => {
      try {
        setLoading(true);

        const response = await getTranslationHistory();

        console.log("History API Response:", response);

        if (response.success) {
          setHistory(response.data || []);
        } else {
          console.error(
            "Failed to fetch history:",
            response.message
          );
        }
      } catch (error) {
        console.error("History Fetch Error:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchHistory();
  }, []);

  // =========================================================
  // SEARCH
  // =========================================================

  const filteredHistory = history.filter((item) =>
    item.recognizedText
      ?.toLowerCase()
      .includes(search.toLowerCase())
  );

  // =========================================================
  // CLEAR HISTORY
  // =========================================================

  const clearHistory = async () => {
    if (history.length === 0) return;

    const confirmed = window.confirm(
      "Are you sure you want to clear your entire recognition history?"
    );

    if (!confirmed) return;

    try {
      await clearTranslationHistory();

      setHistory([]);
    } catch (error) {
      console.error("Clear History Error:", error);

      alert(
        "Unable to clear history. Please try again."
      );
    }
  };

  // =========================================================
  // AVERAGE CONFIDENCE
  // =========================================================

  const averageConfidence =
    history.length > 0
      ? (
          history.reduce(
            (total, item) =>
              total + Number(item.confidence || 0),
            0
          ) / history.length
        ).toFixed(1) + "%"
      : "0%";

  return (
    <main className="history-page">
      <div className="history-container">

        {/* =====================================================
            HEADER
        ====================================================== */}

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

          <div className="history-header-actions">

            <button
              type="button"
              onClick={clearHistory}
              disabled={history.length === 0 || loading}
              className="clear-history-btn"
            >
              <Trash2 size={18} />

              <span>
                Clear History
              </span>
            </button>

          </div>

        </section>


        {/* =====================================================
            STAT CARDS
        ====================================================== */}

        <section className="history-stats">

          {/* Total Recognitions */}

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


          {/* Average Confidence */}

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


        {/* =====================================================
            SEARCH
        ====================================================== */}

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


        {/* =====================================================
            HISTORY LIST
        ====================================================== */}

        <section className="history-list-card">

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
              LOADING
          ================================================== */}

          {loading ? (

            <div className="history-empty">

              <div className="history-empty-icon">
                <Clock size={42} />
              </div>

              <h2>
                Loading History...
              </h2>

              <p>
                Fetching your recognition records.
              </p>

            </div>

          ) : filteredHistory.length > 0 ? (

            /* =================================================
               HISTORY ITEMS
            ================================================== */

            <div className="history-items">

              {filteredHistory.map((item) => (

                <div
                  key={item.id}
                  className="history-item"
                >

                  {/* LEFT */}

                  <div className="history-item-left">

                    <div className="history-success-icon">
                      <CheckCircle2 size={21} />
                    </div>

                    <div className="history-item-info">

                      <h3>
                        {item.recognizedText}
                      </h3>

                      <p>
                        Translation:

                        <span>
                          {item.translatedText}
                        </span>
                      </p>

                    </div>

                  </div>


                  {/* RIGHT */}

                  <div className="history-item-right">

                    <div className="history-confidence">

                      <strong>
                        {Number(item.confidence || 0).toFixed(2)}%
                      </strong>

                      <span>
                        Confidence
                      </span>

                    </div>


                    <div className="history-time">

                      <strong>
                        {item.translatedAt
                          ? new Date(
                              item.translatedAt
                            ).toLocaleString()
                          : "Unknown"}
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