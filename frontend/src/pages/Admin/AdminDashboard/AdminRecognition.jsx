
import {
  Activity,
  Brain,
  CheckCircle2,
  Clock3,
  Gauge,
  Layers3,
  ScanFace,
  Server,
  Sparkles,
  TrendingUp,
  Users,
} from "lucide-react";

import { useEffect, useState } from "react";
import { getAllTranslations } from "../../../services/adminService";

import "./AdminRecognition.css";

const AI_HEALTH_URL = "http://127.0.0.1:8000/health";

const AdminRecognition = () => {
  const [translations, setTranslations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [aiHealth, setAiHealth] = useState(null);
  const [aiHealthError, setAiHealthError] = useState("");

  // Load translation history
  useEffect(() => {
    const loadTranslations = async () => {
      try {
        setLoading(true);
        setError("");

        const data = await getAllTranslations();

        setTranslations(Array.isArray(data) ? data : []);
      } catch (err) {
        console.error("Recognition data loading error:", err);

        setError(
          err.response?.data?.message ||
            err.message ||
            "Failed to load recognition data."
        );
      } finally {
        setLoading(false);
      }
    };

    loadTranslations();
  }, []);

  // Load AI service health and metrics
  useEffect(() => {
    let isMounted = true;

    const loadAiHealth = async () => {
      try {
        const response = await fetch(AI_HEALTH_URL);

        if (!response.ok) {
          throw new Error("AI service health check failed");
        }

        const data = await response.json();

        if (isMounted) {
          setAiHealth(data);
          setAiHealthError("");
        }
      } catch (err) {
        console.error("AI health check error:", err);

        if (isMounted) {
          setAiHealth(null);
          setAiHealthError("AI service unavailable");
        }
      }
    };

    loadAiHealth();

    const interval = setInterval(loadAiHealth, 10000);

    return () => {
      isMounted = false;
      clearInterval(interval);
    };
  }, []);

  // AI recognition metrics
  const recognitionMetrics = aiHealth?.recognition;

  const totalRequests =
    recognitionMetrics?.total_requests ?? 0;

  const successfulPredictions =
    recognitionMetrics?.successful_predictions ?? 0;

  const noHandDetected =
    recognitionMetrics?.no_hand_detected ?? 0;

  const failedRequests =
    recognitionMetrics?.failed_requests ?? 0;

  const averageResponseTime =
    recognitionMetrics?.average_response_time_ms ?? null;

  const modelClasses = aiHealth?.classes ?? 0;

  const isAiOnline = aiHealth?.status === "ok";

  const isModelLoaded = aiHealth?.model_loaded === true;

  // Database recognition statistics
  const totalRecognitions = translations.length;

  const today = new Date().toDateString();

  const todayRecognitions = translations.filter(
    (item) =>
      item.translatedAt &&
      new Date(item.translatedAt).toDateString() === today
  ).length;

  const averageConfidence =
    translations.length > 0
      ? Math.round(
          translations.reduce(
            (sum, item) => sum + (Number(item.confidence) || 0),
            0
          ) / translations.length
        )
      : 0;

  const supportedSigns = new Set(
    translations
      .map((item) => item.recognizedText)
      .filter(Boolean)
  ).size;

  return (
    <div className="admin-recognition-page">

      {/* HEADER */}
      <div className="admin-recognition-header">
        <div>
          <p className="admin-recognition-eyebrow">
            RECOGNITION MANAGEMENT
          </p>

          <h1>Recognition Monitor</h1>

          <p>
            Monitor Indian Sign Language recognition performance and system
            activity.
          </p>
        </div>

        <div
          className={`admin-recognition-live ${
            isAiOnline ? "" : "offline"
          }`}
        >
          <span className="admin-recognition-live-dot"></span>
          {isAiOnline
            ? "Recognition Service Online"
            : "Recognition Service Offline"}
        </div>
      </div>

      {/* DATABASE STATISTICS */}
      <div className="admin-recognition-stats">

        <div className="admin-recognition-stat-card">
          <div className="admin-recognition-stat-icon blue">
            <Activity size={19} />
          </div>

          <div>
            <span>Total Recognitions</span>
            <strong>{totalRecognitions}</strong>

            <small>
              <TrendingUp size={12} />
              Overall database activity
            </small>
          </div>
        </div>

        <div className="admin-recognition-stat-card">
          <div className="admin-recognition-stat-icon purple">
            <ScanFace size={19} />
          </div>

          <div>
            <span>Today's Recognitions</span>
            <strong>{todayRecognitions}</strong>

            <small>
              <TrendingUp size={12} />
              Today's activity
            </small>
          </div>
        </div>

        <div className="admin-recognition-stat-card">
          <div className="admin-recognition-stat-icon green">
            <Gauge size={19} />
          </div>

          <div>
            <span>Average Confidence</span>
            <strong>{averageConfidence}%</strong>

            <small>
              <CheckCircle2 size={12} />
              Recorded prediction confidence
            </small>
          </div>
        </div>

        <div className="admin-recognition-stat-card">
          <div className="admin-recognition-stat-icon orange">
            <Layers3 size={19} />
          </div>

          <div>
            <span>Unique Recognized Signs</span>
            <strong>{supportedSigns}</strong>

            <small>
              <Sparkles size={12} />
              Unique signs in recorded history
            </small>
          </div>
        </div>

      </div>

      {/* SERVICE + MODEL */}
      <div className="admin-recognition-grid">

        {/* SERVICE STATUS */}
        <section className="admin-recognition-panel">

          <div className="admin-recognition-panel-header">
            <div>
              <p>AI SERVICE</p>
              <h2>Recognition Service</h2>
            </div>

            <Server size={19} />
          </div>

          <div className="admin-recognition-service-list">

            {/* AI SERVICE */}
            <div className="admin-recognition-service-item">
              <div className="admin-recognition-service-info">
                <span className="admin-recognition-service-icon">
                  <Server size={16} />
                </span>

                <div>
                  <strong>AI Recognition Service</strong>
                  <small>Prediction API</small>
                </div>
              </div>

              <span
                className={`admin-recognition-status ${
                  isAiOnline ? "online" : "offline"
                }`}
              >
                <span></span>
                {aiHealth === null
                  ? "Checking"
                  : isAiOnline
                    ? "Online"
                    : "Degraded"}
              </span>
            </div>

            {/* RECOGNITION PROCESSING */}
            <div className="admin-recognition-service-item">
              <div className="admin-recognition-service-info">
                <span className="admin-recognition-service-icon">
                  <ScanFace size={16} />
                </span>

                <div>
                  <strong>Recognition Processing</strong>
                  <small>Camera frame processing</small>
                </div>
              </div>

              <span
                className={`admin-recognition-status ${
                  isAiOnline ? "online" : "offline"
                }`}
              >
                <span></span>
                {isAiOnline ? "Ready" : "Unavailable"}
              </span>
            </div>

            {/* RECOGNITION MODEL */}
            <div className="admin-recognition-service-item">
              <div className="admin-recognition-service-info">
                <span className="admin-recognition-service-icon">
                  <Brain size={16} />
                </span>

                <div>
                  <strong>Recognition Model</strong>
                  <small>Random Forest classifier</small>
                </div>
              </div>

              <span
                className={`admin-recognition-status ${
                  isModelLoaded ? "online" : "offline"
                }`}
              >
                <span></span>
                {aiHealth === null
                  ? "Checking"
                  : isModelLoaded
                    ? "Loaded"
                    : "Not Loaded"}
              </span>
            </div>

          </div>

          {aiHealthError && (
            <p className="admin-recognition-error">
              {aiHealthError}
            </p>
          )}

        </section>

        {/* MODEL PERFORMANCE */}
        <section className="admin-recognition-panel">

          <div className="admin-recognition-panel-header">
            <div>
              <p>MODEL PERFORMANCE</p>
              <h2>Recognition Quality</h2>
            </div>

            <Brain size={19} />
          </div>

          <div className="admin-recognition-performance">

            {/* MODEL ACCURACY */}
            <div className="admin-recognition-performance-item">
              <div>
                <span>Model Accuracy</span>
                <strong>N/A</strong>
              </div>

              <div className="admin-recognition-progress">
                <div style={{ width: "0%" }}></div>
              </div>
            </div>

            {/* AVERAGE CONFIDENCE */}
            <div className="admin-recognition-performance-item">
              <div>
                <span>Average Confidence</span>
                <strong>{averageConfidence}%</strong>
              </div>

              <div className="admin-recognition-progress">
                <div
                  style={{
                    width: `${Math.min(100, Math.max(0, averageConfidence))}%`,
                  }}
                ></div>
              </div>
            </div>

            {/* AVERAGE RESPONSE TIME */}
            <div className="admin-recognition-response">
              <div className="admin-recognition-response-icon">
                <Clock3 size={17} />
              </div>

              <div>
                <span>Average Response Time</span>

                <strong>
                  {averageResponseTime !== null
                    ? `${averageResponseTime.toFixed(2)} ms`
                    : "N/A"}
                </strong>

                <small>
                  {aiHealthError || "Live AI service metrics"}
                </small>
              </div>
            </div>

          </div>

        </section>

      </div>

      {/* LIVE API RECOGNITION STATISTICS */}
      <section className="admin-recognition-panel admin-recognition-api-panel">

        <div className="admin-recognition-panel-header">
          <div>
            <p>LIVE AI API METRICS</p>
            <h2>Recognition Statistics</h2>
          </div>

          <Activity size={19} />
        </div>

        <div className="admin-recognition-stats">

          <div className="admin-recognition-stat-card">
            <div className="admin-recognition-stat-icon blue">
              <Activity size={19} />
            </div>

            <div>
              <span>Total API Requests</span>
              <strong>{totalRequests}</strong>
              <small>Python prediction requests</small>
            </div>
          </div>

          <div className="admin-recognition-stat-card">
            <div className="admin-recognition-stat-icon green">
              <CheckCircle2 size={19} />
            </div>

            <div>
              <span>Successful Predictions</span>
              <strong>{successfulPredictions}</strong>
              <small>Successful API predictions</small>
            </div>
          </div>

          <div className="admin-recognition-stat-card">
            <div className="admin-recognition-stat-icon purple">
              <ScanFace size={19} />
            </div>

            <div>
              <span>No Hand Detected</span>
              <strong>{noHandDetected}</strong>
              <small>Requests without detected hands</small>
            </div>
          </div>

          <div className="admin-recognition-stat-card">
            <div className="admin-recognition-stat-icon orange">
              <Server size={19} />
            </div>

            <div>
              <span>Failed Requests</span>
              <strong>{failedRequests}</strong>
              <small>Failed API requests</small>
            </div>
          </div>

        </div>

        <small className="admin-recognition-api-note">
          API metrics are held in Python service memory and reset when the
          service restarts.
        </small>

      </section>

      {/* RECENT RECOGNITIONS */}
      <section className="admin-recognition-recent">

        <div className="admin-recognition-panel-header">
          <div>
            <p>RECENT ACTIVITY</p>
            <h2>Recent Recognitions</h2>
          </div>

          <Users size={19} />
        </div>

        <div className="admin-recognition-table-wrapper">

          <table className="admin-recognition-table">

            <thead>
              <tr>
                <th>User</th>
                <th>Recognized Sign</th>
                <th>Confidence</th>
                <th>Time</th>
                <th>Status</th>
              </tr>
            </thead>

            <tbody>

              {loading ? (
                <tr>
                  <td colSpan="5">Loading recognitions...</td>
                </tr>
              ) : error ? (
                <tr>
                  <td colSpan="5">{error}</td>
                </tr>
              ) : translations.length === 0 ? (
                <tr>
                  <td colSpan="5">No recognition records found.</td>
                </tr>
              ) : (
                [...translations]
                  .sort(
                    (a, b) =>
                      new Date(b.translatedAt) -
                      new Date(a.translatedAt)
                  )
                  .slice(0, 10)
                  .map((item) => (
                    <tr key={item.id}>

                      <td>
                        <div className="admin-recognition-user">

                          <div className="admin-recognition-avatar">
                            {(
                              item.userName ||
                              item.userEmail ||
                              "U"
                            )
                              .charAt(0)
                              .toUpperCase()}
                          </div>

                          <strong>
                            {item.userName ||
                              item.userEmail ||
                              "Unknown"}
                          </strong>

                        </div>
                      </td>

                      <td>
                        <span className="admin-recognition-sign">
                          {item.recognizedText || "N/A"}
                        </span>
                      </td>

                      <td>
                        <div className="admin-recognition-confidence">

                          <div className="admin-recognition-confidence-track">
                            <div
                              style={{
                                width: `${Math.min(
                                  100,
                                  Math.max(
                                    0,
                                    Number(item.confidence) || 0
                                  )
                                )}%`,
                              }}
                            ></div>
                          </div>

                          <span>
                            {Number(item.confidence) || 0}%
                          </span>

                        </div>
                      </td>

                      <td>
                        <span className="admin-recognition-time">
                          <Clock3 size={13} />

                          {item.translatedAt
                            ? new Date(
                                item.translatedAt
                              ).toLocaleString()
                            : "N/A"}
                        </span>
                      </td>

                      <td>
                        <span className="admin-recognition-result success">
                          <CheckCircle2 size={13} />
                          Recorded
                        </span>
                      </td>

                    </tr>
                  ))
              )}

            </tbody>

          </table>

        </div>

      </section>

      {/* MODEL INFORMATION */}
      <section className="admin-recognition-model">

        <div className="admin-recognition-model-icon">
          <Brain size={21} />
        </div>

        <div className="admin-recognition-model-content">

          <p>RECOGNITION SYSTEM</p>

          <h2>Indian Sign Language Recognition</h2>

          <span>
            The current recognition pipeline processes hand landmarks
            extracted using MediaPipe and uses a Random Forest classifier
            for static sign classification.
          </span>

        </div>

        <div className="admin-recognition-model-tags">
          <span>MediaPipe</span>
          <span>Random Forest</span>
          <span>{modelClasses} Classes</span>
        </div>

      </section>

    </div>
  );
};

export default AdminRecognition;
