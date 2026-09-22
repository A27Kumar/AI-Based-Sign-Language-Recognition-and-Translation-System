import {
  UserRound,
  Mail,
  ShieldCheck,
  Activity,
  CheckCircle2,
  Target,
  LockKeyhole,
  LogOut,
} from "lucide-react";

import axios from "axios";
import { useEffect, useState } from "react";

import { useNavigate } from "react-router-dom";
import { getTranslationHistory } from "../../services/historyService";

import "./Profile.css";

const Profile = () => {
const navigate = useNavigate();

const [user, setUser] = useState(null);
const [history, setHistory] = useState([]);
const [loading, setLoading] = useState(true);

const [showPasswordForm, setShowPasswordForm] = useState(false);

const [currentPassword, setCurrentPassword] = useState("");
const [newPassword, setNewPassword] = useState("");
const [confirmPassword, setConfirmPassword] = useState("");

const [passwordLoading, setPasswordLoading] = useState(false);

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        setLoading(true);

        const token = localStorage.getItem("token");

        const response = await axios.get(
          "http://localhost:8080/api/user/profile",
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        console.log(
          "Profile API Response:",
          response.data
        );

        if (response.data.success) {
          setUser(response.data.data);
        }
      } catch (error) {
        console.error(
          "Profile Fetch Error:",
          error
        );

        if (error.response?.status === 401) {
          localStorage.removeItem("token");
          localStorage.removeItem("user");

          navigate("/login");
        }
      } finally {
        setLoading(false);
      }
    };

    fetchProfile();
  }, [navigate]);


  useEffect(() => {
    const fetchStatistics = async () => {
      try {
        const response =
          await getTranslationHistory();

        if (response.success) {
          setHistory(response.data || []);
        }
      } catch (error) {
        console.error(
          "Profile Statistics Error:",
          error
        );
      }
    };

    fetchStatistics();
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


  const statistics = [
    {
      title: "Total Predictions",
      value: totalPredictions,
      icon: Activity,
    },
    {
      title: "Successful",
      value: successfulPredictions,
      icon: CheckCircle2,
    },
    {
      title: "Accuracy",
      value: `${averageConfidence}%`,
      icon: Target,
    },
  ];

  const handleChangePassword = async (e) => {
  e.preventDefault();

  if (!currentPassword || !newPassword || !confirmPassword) {
    alert("Please fill all password fields.");
    return;
  }

  if (newPassword.length < 6) {
    alert("New password must be at least 6 characters.");
    return;
  }

  if (newPassword !== confirmPassword) {
    alert("New password and confirm password do not match.");
    return;
  }

  try {
    setPasswordLoading(true);

    const token = localStorage.getItem("token");

    const response = await axios.put(
      "http://localhost:8080/api/user/change-password",
      {
        currentPassword,
        newPassword,
        confirmPassword,
      },
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );

    console.log(
      "Change Password Response:",
      response.data
    );

    if (response.data.success) {
      alert("Password changed successfully.");

      setCurrentPassword("");
      setNewPassword("");
      setConfirmPassword("");

      setShowPasswordForm(false);
    } else {
      alert(
        response.data.message ||
        "Unable to change password."
      );
    }

  } catch (error) {
    console.error(
      "Change Password Error:",
      error
    );

    alert(
      error.response?.data?.message ||
      "Unable to change password."
    );
  } finally {
    setPasswordLoading(false);
  }
};


  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");

    navigate("/login");
  };

  return (
    <main className="profile-page">

      {/* =====================================================
          HEADER
      ====================================================== */}

      <header className="profile-header">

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
              {user?.fullName || "Loading..."}
            </h2>

            <div className="profile-email">
              <Mail size={16} />

              <span>
                {user?.email || "Loading..."}
              </span>
            </div>

            <span className="profile-role">
              {user?.role || "Loading..."}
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
    {user?.fullName || "Loading..."}
  </strong>

</div>


<div className="profile-information-item">

  <span>
    Email Address
  </span>

  <strong>
    {user?.email || "Loading..."}
  </strong>

</div>


<div className="profile-information-item">

  <span>
    Account Type
  </span>

  <strong>
    {user?.role || "Loading..."}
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
                onClick={() =>
                setShowPasswordForm(!showPasswordForm)
               }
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

          {showPasswordForm && (
  <form
    className="change-password-form"
    onSubmit={handleChangePassword}
  >

    <div className="password-field">
      <label>
        Current Password
      </label>

      <input
        type="password"
        value={currentPassword}
        onChange={(e) =>
          setCurrentPassword(e.target.value)
        }
        placeholder="Enter current password"
      />
    </div>


    <div className="password-field">
      <label>
        New Password
      </label>

      <input
        type="password"
        value={newPassword}
        onChange={(e) =>
          setNewPassword(e.target.value)
        }
        placeholder="Enter new password"
      />
    </div>


    <div className="password-field">
      <label>
        Confirm New Password
      </label>

      <input
        type="password"
        value={confirmPassword}
        onChange={(e) =>
          setConfirmPassword(e.target.value)
        }
        placeholder="Confirm new password"
      />
    </div>


    <div className="password-form-actions">

      <button
        type="button"
        onClick={() => {
          setShowPasswordForm(false);

          setCurrentPassword("");
          setNewPassword("");
          setConfirmPassword("");
        }}
      >
        Cancel
      </button>

      <button
        type="submit"
        disabled={passwordLoading}
      >
        {passwordLoading
          ? "Updating..."
          : "Update Password"}
      </button>

    </div>

  </form>
  )}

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