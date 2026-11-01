import {
  Activity,
  Clock3,
  Database,
  Server,
  ShieldCheck,
  Users,
} from "lucide-react";

import { useEffect, useState } from "react";

import { getAdminDashboard, getAllUsers, getAllTranslations } from "../../../services/adminService";

import AdminStatCard from "../../../components/admin/AdminStatCard";



import "./AdminDashboard.css";

const StatusBadge = ({ status }) => {
  const labels = {
    checking: "Checking",
    up: "UP",
    down: "DOWN",
    unverified: "Unverified",
  };

  return (
    <div className={`admin-status-badge ${status}`}>
      <span />
      {labels[status] || "Unverified"}
    </div>
  );
};

const AdminDashboard = () => {

const [dashboardData, setDashboardData] = useState(null);
const [users, setUsers] = useState([]);
const [translations, setTranslations] = useState([]);

const [loading, setLoading] = useState(true);
const [error, setError] = useState("");
const [serviceStatus, setServiceStatus] = useState({
  backend: "checking",
  database: "checking",
  ai: "checking",
  modelLoaded: null,
  classes: null,
});


useEffect(() => {
  const loadDashboard = async () => {
    try {
      setLoading(true);
      setError("");

      const [dashboard, usersData, translationsData] =
        await Promise.all([
          getAdminDashboard(),
          getAllUsers(),
          getAllTranslations(),
        ]);

      setDashboardData(dashboard);
      setUsers(usersData);
      setTranslations(translationsData);
    } catch (err) {
      console.error("Admin dashboard loading error:", err);
      setError(
        err.response?.data?.message ||
          err.message ||
          "Failed to load admin dashboard."
      );
    } finally {
      setLoading(false);
    }
  };

  loadDashboard();
}, []);

useEffect(() => {
  let isMounted = true;

  const checkServices = async () => {
    const nextStatus = {
      backend: "down",
      database: "unverified",
      ai: "down",
      modelLoaded: null,
      classes: null,
    };

    // Spring Boot + MySQL Health Check
    try {
      const response = await fetch(
        "http://localhost:8080/actuator/health"
      );

      console.log("Spring Boot health response:", response.status);

      if (response.ok) {
        const data = await response.json();

        console.log("Spring Boot health data:", data);

        nextStatus.backend =
          data.status === "UP" ? "up" : "down";

        const dbStatus = data.components?.db?.status;

        nextStatus.database =
          dbStatus === "UP"
            ? "up"
            : dbStatus === "DOWN"
              ? "down"
              : "unverified";
      }
    } catch (error) {
      console.error("Backend health check failed:", error);
    }

    // Python AI Service Health Check
    try {
      const response = await fetch(
        "http://127.0.0.1:8000/health"
      );

      console.log("AI Service response status:", response.status);

      if (response.ok) {
        const data = await response.json();

        console.log("AI Service health data:", data);

        nextStatus.ai =
          data.status === "ok" ? "up" : "down";

        nextStatus.modelLoaded = data.model_loaded;
        nextStatus.classes = data.classes;

        if (data.model_loaded !== true) {
          nextStatus.ai = "down";
        }
      }
    } catch (error) {
      console.error("AI Service health check failed:", error);
    }

    if (isMounted) {
      setServiceStatus(nextStatus);
    }
  };

  checkServices();

  const intervalId = setInterval(checkServices, 10000);

  return () => {
    isMounted = false;
    clearInterval(intervalId);
  };
}, []);



  const recognitionActivity = Array.from({ length: 7 }, (_, index) => {
  const date = new Date();
  date.setHours(0, 0, 0, 0);
  date.setDate(date.getDate() - (6 - index));

  const count = translations.filter((translation) => {
    if (!translation.translatedAt) return false;

    const translatedDate = new Date(translation.translatedAt);

    return (
      !Number.isNaN(translatedDate.getTime()) &&
      translatedDate.getFullYear() === date.getFullYear() &&
      translatedDate.getMonth() === date.getMonth() &&
      translatedDate.getDate() === date.getDate()
    );
  }).length;

  return {
    day: date.toLocaleDateString("en-US", { weekday: "short" }),
    count,
  };
});

const maxRecognitionCount = Math.max(
  1,
  ...recognitionActivity.map((item) => item.count)
);

  return (
    <div className="admin-dashboard">

      {/* ================= HEADER ================= */}

      <div className="admin-dashboard-header">

        <div>
          <p className="admin-dashboard-eyebrow">
            SYSTEM OVERVIEW
          </p>

          <h1>
            Admin Dashboard
          </h1>

          <p className="admin-dashboard-description">
            Monitor users, recognition activity, feedback and system
            performance from one place.
          </p>
        </div>

        <div className="admin-dashboard-date">
          <Clock3 size={14} />
          <span>Live overview</span>
        </div>

      </div>

      {error && (
  <div className="admin-error-message" role="alert">
    {error}
  </div>
      )}


      {/* ================= STAT CARDS ================= */}

      <div className="admin-stats-grid">

       <AdminStatCard
  title="Total Users"
  value={dashboardData?.totalUsers ?? 0}
  type="users"
  subtitle="Registered users"
/>

<AdminStatCard
  title="Total Translations"
  value={dashboardData?.totalTranslations ?? 0}
  type="recognition"
  subtitle="Saved translations"
/>

<AdminStatCard
  title="Total Feedback"
  value={dashboardData?.totalFeedback ?? 0}
  type="feedback"
  subtitle="User feedback received"
/>

<AdminStatCard
  title="Active Users"
  value={dashboardData?.totalActiveUsers ?? 0}
  type="users"
  subtitle="Enabled user accounts"
/>

      </div>


      {/* ================= MAIN OVERVIEW GRID ================= */}

      <div className="admin-overview-grid">

        {/* ================= ACTIVITY CHART ================= */}

        <section className="admin-panel admin-activity-panel">

          <div className="admin-panel-header">

            <div>
              <p className="admin-panel-label">
                RECOGNITION
              </p>

              <h2>
                Recognition Activity
              </h2>

              <span>
                Sign recognition activity over the last 7 days
              </span>
            </div>

            <div className="admin-panel-icon">
              <Activity size={18} />
            </div>

          </div>


          <div className="admin-chart">

            {recognitionActivity.map((item) => {

              const height =
                (item.count / maxRecognitionCount) * 100;

              return (
                <div
                  className="admin-chart-column"
                  key={item.day}
                >

                  <div className="admin-chart-value">
                    {item.count}
                  </div>

                  <div className="admin-chart-bar-wrapper">

                    <div
                      className="admin-chart-bar"
                      style={{
                        height: `${height}%`,
                      }}
                    />

                  </div>

                  <span className="admin-chart-day">
                    {item.day}
                  </span>

                </div>
              );

            })}

          </div>

        </section>


        {/* ================= SYSTEM STATUS ================= */}

        <section className="admin-panel admin-status-panel">

          <div className="admin-panel-header">

            <div>
              <p className="admin-panel-label">
                SYSTEM
              </p>

              <h2>
                System Status
              </h2>

              <span>
                Current service availability
              </span>
            </div>

            <div className="admin-panel-icon">
              <ShieldCheck size={18} />
            </div>

          </div>


          

        <div className="admin-status-list">
  <div className="admin-status-item">
    <div className="admin-status-left">
      <div className="admin-status-service-icon">
        <Server size={16} />
      </div>
      <div>
        <p>Spring Boot Backend</p>
        <span>Actuator health endpoint</span>
      </div>
    </div>
    <StatusBadge status={serviceStatus.backend} />
  </div>

  <div className="admin-status-item">
    <div className="admin-status-left">
      <div className="admin-status-service-icon">
        <Activity size={16} />
      </div>
      <div>
        <p>AI Recognition Service</p>
        <span>
          {serviceStatus.modelLoaded === null
            ? "Model status unavailable"
            : serviceStatus.modelLoaded
              ? `${serviceStatus.classes} classes loaded`
              : "Model not loaded"}
        </span>
      </div>
    </div>
    <StatusBadge
      status={
        serviceStatus.ai === "up" && serviceStatus.modelLoaded === false
          ? "down"
          : serviceStatus.ai
      }
    />
  </div>

  <div className="admin-status-item">
    <div className="admin-status-left">
      <div className="admin-status-service-icon">
        <Database size={16} />
      </div>
      <div>
        <p>MySQL Database</p>
        <span>Database connectivity</span>
      </div>
    </div>
    <StatusBadge status={serviceStatus.database} />
  </div>

  <div className="admin-status-footer">
    <Activity size={15} />
    <span>Health checks refresh every 10 seconds.</span>
  </div>
</div>

        </section>

      </div>


      {/* ================= RECENT USERS ================= */}

      <section className="admin-panel admin-table-panel">

        <div className="admin-panel-header">

          <div>
            <p className="admin-panel-label">
              USERS
            </p>

            <h2>
              Recent Users
            </h2>

            <span>
              Latest registered users on the platform
            </span>
          </div>

          <div className="admin-panel-icon">
            <Users size={18} />
          </div>

        </div>


        <div className="admin-table-wrapper">

          <table className="admin-table">

            <thead>
              <tr>
                <th>User</th>
                <th>Email</th>
                <th>Role</th>
                <th>Status</th>
              </tr>
            </thead>

         <tbody>
  {loading ? (
    <tr>
      <td colSpan={4} style={{ textAlign: "center", padding: "24px" }}>
        Loading users...
      </td>
    </tr>
  ) : users.length > 0 ? (
    users.map((user) => (
      <tr key={user.id}>
        <td>
          <div className="admin-user-cell">
            <div className="admin-user-avatar">
              {(user.fullName || user.email || "U")
                .charAt(0)
                .toUpperCase()}
            </div>
            <span>{user.fullName || "Unnamed User"}</span>
          </div>
        </td>

        <td>
          <span className="admin-email">{user.email}</span>
        </td>

        <td>
          <span className="admin-role-badge">{user.role}</span>
        </td>

        <td>
          <span
            className={`admin-user-status ${
              user.enabled ? "active" : "inactive"
            }`}
          >
            <span />
            {user.enabled ? "Active" : "Inactive"}
          </span>
        </td>
      </tr>
    ))
  ) : (
    <tr>
      <td colSpan={4} style={{ textAlign: "center", padding: "24px" }}>
        No users found.
      </td>
    </tr>
  )}
</tbody>

          </table>

        </div>

      </section>


      {/* ================= RECENT RECOGNITIONS ================= */}

      <section className="admin-panel admin-table-panel">

        <div className="admin-panel-header">

          <div>
            <p className="admin-panel-label">
              RECOGNITION ACTIVITY
            </p>

            <h2>
              Recent Recognitions
            </h2>

            <span>
              Latest Indian Sign Language recognition activity
            </span>
          </div>

          <div className="admin-panel-icon">
            <Activity size={18} />
          </div>

        </div>


        <div className="admin-table-wrapper">

          <table className="admin-table">

            <thead>
              <tr>
                <th>User</th>
                <th>Recognized Sign</th>
                <th>Confidence</th>
                <th>Time</th>
              </tr>
            </thead>

       <tbody>
  {translations.length > 0 ? (
    translations.map((translation) => (
      <tr key={translation.id}>
        <td>
          <div className="admin-user-cell">
            <div className="admin-user-avatar recognition-avatar">
              {(translation.userName || translation.userEmail || "U")
                .charAt(0)
                .toUpperCase()}
            </div>
            <span>{translation.userName || "Unknown User"}</span>
          </div>
        </td>

        <td>
          <span className="admin-sign-name">
            {translation.recognizedText || "—"}
          </span>
        </td>

        <td>
          <div className="admin-confidence">
            <div className="admin-confidence-track">
              <div
                className="admin-confidence-fill"
                style={{
                  width: `${Math.min(
                    100,
                    Math.max(0, translation.confidence ?? 0)
                  )}%`,
                }}
              />
            </div>

            <span>
              {translation.confidence != null
                ? `${translation.confidence}%`
                : "—"}
            </span>
          </div>
        </td>

        <td>
          <span className="admin-time">
            {translation.translatedAt
              ? new Date(translation.translatedAt).toLocaleString()
              : "—"}
          </span>
        </td>
      </tr>
    ))
  ) : (
    <tr>
      <td colSpan={4} style={{ textAlign: "center", padding: "24px" }}>
        {loading ? "Loading translations..." : "No translations found"}
      </td>
    </tr>
  )}
</tbody>

          </table>

        </div>

      </section>

    </div>
  );
};

export default AdminDashboard;