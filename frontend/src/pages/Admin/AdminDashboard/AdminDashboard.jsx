import {
  Activity,
  CheckCircle2,
  Clock3,
  Database,
  Server,
  ShieldCheck,
  Users,
} from "lucide-react";

import AdminStatCard from "../../../components/admin/AdminStatCard";

import {
  adminStats,
  recognitionActivity,
  recentUsers,
  recentRecognitions,
  systemStatus,
} from "../../../data/adminDummyData";

import "./AdminDashboard.css";

const AdminDashboard = () => {
  const maxRecognitionCount = Math.max(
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


      {/* ================= STAT CARDS ================= */}

      <div className="admin-stats-grid">

        <AdminStatCard
          title="Total Users"
          value={adminStats.totalUsers}
          type="users"
          subtitle="Registered users"
          trend="+12.5%"
        />

        <AdminStatCard
          title="Total Recognitions"
          value={adminStats.totalRecognitions.toLocaleString()}
          type="recognition"
          subtitle="Sign recognitions"
          trend="+8.2%"
        />

        <AdminStatCard
          title="Total Feedback"
          value={adminStats.totalFeedback}
          type="feedback"
          subtitle="User feedback received"
          trend="+5.7%"
        />

        <AdminStatCard
          title="Recognition Accuracy"
          value={`${adminStats.accuracy}%`}
          type="accuracy"
          subtitle="Test dataset accuracy"
          trend="+2.1%"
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

            {systemStatus.map((service) => {

              let Icon = Server;

              if (service.name.includes("AI")) {
                Icon = Activity;
              }

              if (service.name.includes("Database")) {
                Icon = Database;
              }

              return (
                <div
                  className="admin-status-item"
                  key={service.id}
                >

                  <div className="admin-status-left">

                    <div className="admin-status-service-icon">
                      <Icon size={16} />
                    </div>

                    <div>
                      <p>{service.name}</p>
                      <span>Service operational</span>
                    </div>

                  </div>

                  <div className="admin-status-badge">
                    <span />
                    {service.status}
                  </div>

                </div>
              );

            })}

          </div>


          <div className="admin-status-footer">
            <CheckCircle2 size={15} />
            <span>All monitored services are operational</span>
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

              {recentUsers.map((user) => (
                <tr key={user.id}>

                  <td>
                    <div className="admin-user-cell">

                      <div className="admin-user-avatar">
                        {user.name.charAt(0)}
                      </div>

                      <span>{user.name}</span>

                    </div>
                  </td>

                  <td>
                    <span className="admin-email">
                      {user.email}
                    </span>
                  </td>

                  <td>
                    <span className="admin-role-badge">
                      {user.role}
                    </span>
                  </td>

                  <td>
                    <span
                      className={`admin-user-status ${
                        user.status.toLowerCase()
                      }`}
                    >
                      <span />
                      {user.status}
                    </span>
                  </td>

                </tr>
              ))}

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

              {recentRecognitions.map((recognition) => (
                <tr key={recognition.id}>

                  <td>
                    <div className="admin-user-cell">

                      <div className="admin-user-avatar recognition-avatar">
                        {recognition.user.charAt(0)}
                      </div>

                      <span>{recognition.user}</span>

                    </div>
                  </td>

                  <td>
                    <span className="admin-sign-name">
                      {recognition.sign}
                    </span>
                  </td>

                  <td>

                    <div className="admin-confidence">

                      <div className="admin-confidence-track">
                        <div
                          className="admin-confidence-fill"
                          style={{
                            width: `${recognition.confidence}%`,
                          }}
                        />
                      </div>

                      <span>
                        {recognition.confidence}%
                      </span>

                    </div>

                  </td>

                  <td>
                    <span className="admin-time">
                      {recognition.time}
                    </span>
                  </td>

                </tr>
              ))}

            </tbody>

          </table>

        </div>

      </section>

    </div>
  );
};

export default AdminDashboard;