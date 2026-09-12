import {
  ArrowLeft,
  UserRound,
  Mail,
  ShieldCheck,
  Activity,
  CheckCircle2,
  Target,
  LockKeyhole,
  LogOut,
} from "lucide-react";

import { useNavigate } from "react-router-dom";

import "./Profile.css";

const Profile = () => {
  const navigate = useNavigate();

  /* =========================================================
     TEMPORARY USER DATA

     BACKEND:
     Later JWT / Spring Boot API se actual user information
     fetch karenge.

     Example future API:
     GET /api/user/profile
  ========================================================== */

  const user = {
    name: "User",
    email: "user@example.com",
    role: "User",
  };

  /* =========================================================
     TEMPORARY STATISTICS

     BACKEND:
     Later dashboard/history API se real statistics aayengi.
  ========================================================== */

  const statistics = [
    {
      title: "Total Predictions",
      value: "0",
      icon: Activity,
    },
    {
      title: "Successful",
      value: "0",
      icon: CheckCircle2,
    },
    {
      title: "Accuracy",
      value: "98%",
      icon: Target,
    },
  ];

  const handleLogout = () => {
    /*
      BACKEND:
      JWT/token remove karna hoga.

      Example future API:
      POST /api/auth/logout
    */

    navigate("/login");
  };

  return (
    <main className="profile-page">

      {/* =====================================================
          HEADER
      ====================================================== */}

      <header className="profile-header">

        <button
          type="button"
          onClick={() => navigate("/dashboard")}
          className="profile-back-button"
        >
          <ArrowLeft size={17} />
          <span>Back to Dashboard</span>
        </button>

        <div className="profile-header-content">

          <div>
            <p className="profile-eyebrow">
              Indian Sign Language System
            </p>

            <h1>
              My Profile
            </h1>

            <p>
              Manage your account information and recognition
              activity.
            </p>
          </div>

        </div>

      </header>


      {/* =====================================================
          CONTENT
      ====================================================== */}

      <div className="profile-container">

        {/* ===================================================
            PROFILE CARD
        ==================================================== */}

        <section className="profile-main-card">

          <div className="profile-avatar">
            <UserRound size={34} />
          </div>

          <div className="profile-user-info">

            <h2>
              {user.name}
            </h2>

            <div className="profile-email">
              <Mail size={16} />
              <span>
                {user.email}
              </span>
            </div>

            <span className="profile-role">
              {user.role}
            </span>

          </div>

        </section>


        {/* ===================================================
            ACCOUNT INFORMATION
        ==================================================== */}

        <section className="profile-card">

          <div className="profile-card-header">

            <div className="profile-card-icon">
              <UserRound size={19} />
            </div>

            <div>
              <h2>
                Account Information
              </h2>

              <p>
                Your basic account details
              </p>
            </div>

          </div>


          <div className="profile-information-grid">

            <div className="profile-information-item">

              <span>
                Full Name
              </span>

              <strong>
                {user.name}
              </strong>

            </div>


            <div className="profile-information-item">

              <span>
                Email Address
              </span>

              <strong>
                {user.email}
              </strong>

            </div>


            <div className="profile-information-item">

              <span>
                Account Type
              </span>

              <strong>
                {user.role}
              </strong>

            </div>

          </div>

        </section>


        {/* ===================================================
            STATISTICS
        ==================================================== */}

        <section className="profile-card">

          <div className="profile-card-header">

            <div className="profile-card-icon">
              <Activity size={19} />
            </div>

            <div>
              <h2>
                Recognition Statistics
              </h2>

              <p>
                Your Indian Sign Language recognition activity
              </p>
            </div>

          </div>


          <div className="profile-statistics">

            {statistics.map((stat) => {

              const Icon = stat.icon;

              return (
                <div
                  key={stat.title}
                  className="profile-stat-item"
                >

                  <div className="profile-stat-icon">
                    <Icon size={20} />
                  </div>

                  <div>
                    <span>
                      {stat.title}
                    </span>

                    <strong>
                      {stat.value}
                    </strong>
                  </div>

                </div>
              );

            })}

          </div>

        </section>


        {/* ===================================================
            SECURITY
        ==================================================== */}

        <section className="profile-card">

          <div className="profile-card-header">

            <div className="profile-card-icon">
              <ShieldCheck size={19} />
            </div>

            <div>
              <h2>
                Security
              </h2>

              <p>
                Manage your account security
              </p>
            </div>

          </div>


          <button
            type="button"
            className="profile-action-button"
          >
            <LockKeyhole size={18} />

            <div>
              <strong>
                Change Password
              </strong>

              <span>
                Update your account password
              </span>
            </div>

          </button>

        </section>


        {/* ===================================================
            LOGOUT
        ==================================================== */}

        <section className="profile-logout-section">

          <button
            type="button"
            onClick={handleLogout}
            className="profile-logout-button"
          >
            <LogOut size={18} />
            <span>
              Sign Out
            </span>
          </button>

        </section>


        {/* ===================================================
            BACKEND INTEGRATION NOTE

            Future APIs:

            GET  /api/user/profile
            PUT  /api/user/profile
            PUT  /api/user/password
            POST /api/auth/logout

            JWT token handling will be added during
            backend integration.
        ================================================== */}

      </div>

    </main>
  );
};

export default Profile;