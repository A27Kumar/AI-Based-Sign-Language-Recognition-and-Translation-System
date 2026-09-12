import {
  Activity,
  Camera,
  CheckCircle2,
  History as HistoryIcon,
  Languages,
  LayoutDashboard,
  LogOut,
  Search,
  Target,
  Upload,
  UserRound,
  ArrowUpRight,
} from "lucide-react";

import { useLocation, useNavigate } from "react-router-dom";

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

const stats = [
  {
    title: "Total Predictions",
    value: "0",
    description: "Total sign recognitions",
    icon: Activity,
    type: "cyan",
  },
  {
    title: "Successful",
    value: "0",
    description: "Successfully recognized",
    icon: CheckCircle2,
    type: "green",
  },
  {
    title: "Accuracy",
    value: "98%",
    description: "Recognition accuracy",
    icon: Target,
    type: "purple",
  },
  {
    title: "Active Sessions",
    value: "0",
    description: "Current recognition sessions",
    icon: Activity,
    type: "orange",
  },
];

const activities = [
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

const Dashboard = () => {
  const navigate = useNavigate();
  const location = useLocation();

  /* =========================================================
     SIDEBAR MENU
  ========================================================== */

  const menuItems = [
    {
      title: "Dashboard",
      icon: LayoutDashboard,
      path: "/dashboard",
    },
    {
      title: "Recognition",
      icon: Camera,
      path: "/recognition",
    },
    {
      title: "History",
      icon: HistoryIcon,
      path: "/history",
    },
    {
      title: "Translation",
      icon: Languages,
      path: "/recognition",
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
          SIDEBAR
      ====================================================== */}

      <aside className="dashboard-sidebar">

        {/* Logo */}

        <div className="sidebar-logo">

          <div className="sidebar-logo-icon">
            <Activity size={20} />
          </div>

          <div className="sidebar-logo-text">

            <h2>
              ISL Translator
            </h2>

            <p>
              Indian Sign Language System
            </p>

          </div>

        </div>


        {/* Navigation */}

        <nav className="sidebar-navigation">

          <p className="sidebar-menu-label">
            Main Menu
          </p>

          <div className="sidebar-menu">

            {menuItems.map((item) => {

              const Icon = item.icon;

              const isActive =
                location.pathname === item.path &&
                item.title !== "Translation";

              return (
                <button
                  key={item.title}
                  onClick={() => navigate(item.path)}
                  className={`sidebar-nav-item ${
                    isActive
                      ? "sidebar-nav-item-active"
                      : ""
                  }`}
                >

                  <Icon size={18} />

                  <span>
                    {item.title}
                  </span>

                </button>
              );

            })}

          </div>

        </nav>


        {/* User Account */}

        <div className="sidebar-user-wrapper">

          <div className="sidebar-user">

            <div className="sidebar-user-info">

              <div className="sidebar-user-icon">
                <UserRound size={18} />
              </div>

              <div>
                <p>
                  User Account
                </p>

                <span>
                  ISL Translator
                </span>
              </div>

            </div>


            <button
              onClick={() => navigate("/login")}
              className="sidebar-signout"
            >

              <LogOut size={14} />

              <span>
                Sign Out
              </span>

            </button>

          </div>

        </div>

      </aside>


      {/* =====================================================
          MAIN AREA
      ====================================================== */}

      <div className="dashboard-main">

        {/* ===================================================
            TOP BAR
        ==================================================== */}

        <header className="dashboard-topbar">

          {/* Search */}

          <div className="dashboard-search">

            <Search size={17} />

            <input
              type="text"
              placeholder="Search dashboard..."
            />

          </div>


          {/* Mobile Title */}

          <div className="dashboard-mobile-title">

            <span>
              ISL Translator
            </span>

            <strong>
              Dashboard
            </strong>

          </div>


          {/* User */}

          <button
            type="button"
            onClick={() => navigate("/profile")}
            className="dashboard-top-user"
          >
            <div className="dashboard-top-user-icon">
              <UserRound size={17} />
            </div>

            <div className="dashboard-top-user-info">

              <p>
                User
              </p>

              <span>
                Account
              </span>

            </div>
          </button>

        </header>


        {/* ===================================================
            CONTENT
        ==================================================== */}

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

                  {activities.map((activity) => (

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
                            {activity.text}
                          </strong>

                          <p>
                            Translation:

                            <span>
                              {activity.translation}
                            </span>

                          </p>

                        </div>

                      </div>


                      <div className="recent-item-right">

                        <strong>
                          {activity.confidence}
                        </strong>

                        <span>
                          {activity.time}
                        </span>

                      </div>

                    </div>

                  ))}

                </div>


                <button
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

      </div>

    </main>
  );
};

export default Dashboard;