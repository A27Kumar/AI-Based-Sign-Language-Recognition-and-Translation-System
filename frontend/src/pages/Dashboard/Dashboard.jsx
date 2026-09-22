import {
  Activity,
  Camera,
  CheckCircle2,
  History as HistoryIcon,
  Languages,
  Target,
  Upload,
  ArrowUpRight,
} from "lucide-react";

import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import { getTranslationHistory } from "../../services/historyService";

import "./Dashboard.css";

/* =========================================================
   TEMPORARY DASHBOARD DATA

   BACKEND API:
   Friend ke backend se data aane ke baad in dummy values ko
   API response se replace karenge.

   Example future API:
   GET /api/dashboard/stats
   GET /api/history/recent
========================================================= */



const Dashboard = () => {
  const navigate = useNavigate();

  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(true);

    useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        setLoading(true);

        const response = await getTranslationHistory();

        console.log("Dashboard History API Response:", response);

        if (response.success) {
          setHistory(response.data || []);
        } else {
          console.error(
            "Failed to fetch dashboard history:",
            response.message
          );
        }
      } catch (error) {
        console.error(
          "Dashboard History Fetch Error:",
          error
        );
      } finally {
        setLoading(false);
      }
    };

    fetchDashboardData();
  }, []);

    const totalPredictions = history.length;

  const successfulPredictions = history.length;

  const averageConfidence =
    history.length > 0
      ? (
          history.reduce(
            (total, item) =>
              total + Number(item.confidence || 0),
            0
          ) / history.length
        ).toFixed(1)
      : "0.0";

  const recentActivities = history.slice(0, 3);

  const stats = [
    {
      title: "Total Predictions",
      value: loading ? "..." : totalPredictions,
      description: "Total sign recognitions",
      icon: Activity,
      type: "cyan",
    },
    {
      title: "Successful",
      value: loading ? "..." : successfulPredictions,
      description: "Successfully recognized",
      icon: CheckCircle2,
      type: "green",
    },
    {
      title: "Accuracy",
      value: loading ? "..." : `${averageConfidence}%`,
      description: "Average recognition confidence",
      icon: Target,
      type: "purple",
    },
    {
      title: "Active Sessions",
      value: "1",
      description: "Current recognition session",
      icon: Activity,
      type: "orange",
    },
  ];

  /* =========================================================
     QUICK ACTIONS

     BACKEND:
     Navigation only hai.
     Recognition page ke andar actual API call hogi.
  ========================================================== */

  const quickActions = [
    {
      title: "Start Recognition",
      description: "Use your camera to recognize signs",
      icon: Camera,
      type: "cyan",
      action: () => navigate("/recognition"),
    },
    {
      title: "Upload Image",
      description: "Recognize a sign from an image",
      icon: Upload,
      type: "blue",
      action: () =>
        navigate("/recognition", {
          state: {
            openUpload: true,
          },
        }),
    },
    {
      title: "View History",
      description: "Check your previous recognitions",
      icon: HistoryIcon,
      type: "purple",
      action: () => navigate("/history"),
    },
    {
      title: "Translation",
      description: "Translate recognized signs",
      icon: Languages,
      type: "orange",
      action: () => navigate("/recognition"),
    },
  ];

  return (
    <main className="dashboard-page">

      {/* =====================================================
          DASHBOARD CONTENT
          
          Sidebar + Topbar ab Common AppLayout se aa rahe hain.
      ====================================================== */}

      <div className="dashboard-content">

        <div className="dashboard-container">

          {/* =================================================
              HEADER
          ================================================== */}

          <section className="dashboard-welcome">

            <div className="dashboard-welcome-content">

              <p className="dashboard-eyebrow">
                Indian Sign Language System
              </p>

              <h1>
                Welcome Back 👋
              </h1>

              <p>
                Manage your sign language recognition and
                translation activities from one powerful
                dashboard.
              </p>

            </div>

            {/* ISL Status */}

            <div className="dashboard-ai-status">

              <div className="dashboard-ai-icon">
                <Activity size={19} />
              </div>

              <div>

                <strong>
                  Indian Sign Language
                </strong>

                <span>
                  Recognition System
                </span>

              </div>

            </div>

          </section>


          {/* =================================================
              STATS
          ================================================== */}

          <section className="dashboard-stats">

            {stats.map((stat) => {

              const Icon = stat.icon;

              return (
                <div
                  key={stat.title}
                  className="dashboard-stat-card"
                >

                  <div className="dashboard-stat-top">

                    <div>

                      <p>
                        {stat.title}
                      </p>

                      <h2>
                        {stat.value}
                      </h2>

                    </div>

                    <div
                      className={`dashboard-stat-icon dashboard-stat-icon-${stat.type}`}
                    >
                      <Icon size={21} />
                    </div>

                  </div>

                  <span className="dashboard-stat-description">
                    {stat.description}
                  </span>

                </div>
              );

            })}

          </section>


          {/* =================================================
              RECENT + QUICK ACTIONS
          ================================================== */}

          <section className="dashboard-main-grid">

            {/* =================================================
                RECENT RECOGNITION
            ================================================== */}

            <div className="dashboard-card">

              <div className="dashboard-card-header">

                <div className="dashboard-card-title">

                  <div className="dashboard-section-icon">
                    <HistoryIcon size={19} />
                  </div>

                  <div>

                    <h2>
                      Recent Recognition
                    </h2>

                    <p>
                      Your latest sign language activity
                    </p>

                  </div>

                </div>

                <span className="dashboard-recent-badge">
                  Recent
                </span>

              </div>


              {/* Recent Items */}

               <div className="recent-items">

  {recentActivities.length > 0 ? (
    recentActivities.map((activity) => (

      <div
        key={activity.id}
        className="recent-item"
      >

        <div className="recent-item-left">

          <div className="recent-success-icon">
            <CheckCircle2 size={19} />
          </div>

          <div className="recent-item-content">

            <strong>
              {activity.recognizedText}
            </strong>

            <p>
              Translation:

              <span>
                {activity.translatedText}
              </span>
            </p>

          </div>

        </div>

        <div className="recent-item-right">

          <strong>
            {Number(activity.confidence || 0).toFixed(2)}%
          </strong>

          <span>
            {activity.translatedAt
              ? new Date(
                  activity.translatedAt
                ).toLocaleString()
              : "Unknown"}
          </span>

        </div>

      </div>

          ))
         ) : (
           <div className="recent-empty">
            <p>
              No recognition activity yet.
            </p>
            </div>
            )}

              </div>

              <button
                type="button"
                onClick={() => navigate("/history")}
                className="view-history-btn"
              >
                View Full Recognition History
              </button>

            </div>


            {/* =================================================
                QUICK ACTIONS
            ================================================== */}

            <div className="dashboard-card">

              <div className="dashboard-card-heading">

                <h2>
                  Quick Actions
                </h2>

                <p>
                  Start your next recognition task
                </p>

              </div>


              <div className="quick-items">

                {quickActions.map((action) => {

                  const Icon = action.icon;

                  return (
                    <button
                      type="button"
                      key={action.title}
                      onClick={action.action}
                      className="quick-action-item"
                    >

                      <div
                        className={`quick-action-icon quick-action-icon-${action.type}`}
                      >
                        <Icon size={20} />
                      </div>


                      <div className="quick-action-content">

                        <strong>
                          {action.title}
                        </strong>

                        <span>
                          {action.description}
                        </span>

                      </div>


                      <ArrowUpRight
                        size={17}
                        className="quick-action-arrow"
                      />

                    </button>
                  );

                })}

              </div>

            </div>

          </section>


          {/* =================================================
              INDIAN SIGN LANGUAGE SYSTEM OVERVIEW
          ================================================== */}

          <section className="dashboard-overview">

            {/* Header */}

            <div className="overview-header">

              <div className="dashboard-card-title">

                <div className="dashboard-section-icon">
                  <Activity size={20} />
                </div>

                <div>

                  <h2>
                    Indian Sign Language System Overview
                  </h2>

                  <p>
                    Current recognition system status
                  </p>

                </div>

              </div>


              <div className="system-ready">

                <span />

                <strong>
                  System Ready
                </strong>

              </div>

            </div>


            {/* Overview Cards */}

            <div className="overview-grid">

              <div className="overview-item">

                <span>
                  Recognition
                </span>

                <strong>
                  Ready
                </strong>

                <p>
                  Camera & image input available
                </p>

              </div>


              <div className="overview-item">

                <span>
                  Translation
                </span>

                <strong>
                  Available
                </strong>

                <p>
                  Sign to text translation
                </p>

              </div>


              <div className="overview-item">

                <span>
                  Recognition Engine
                </span>

                <strong className="overview-active">
                  Active
                </strong>

                <p>
                  Recognition services ready
                </p>

              </div>

            </div>

          </section>


          {/* =================================================
              BACKEND INTEGRATION NOTE

              Future:
              GET /api/dashboard/stats
              GET /api/history/recent
              GET /api/system/status

              Exact endpoints friend ke backend ke according
              baad mein replace karenge.
          ================================================== */}

          <div className="dashboard-bottom-space" />

        </div>

      </div>

    </main>
  );
};

export default Dashboard;