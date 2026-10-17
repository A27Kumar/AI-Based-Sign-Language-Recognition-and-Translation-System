import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { ShieldCheck, Mail, Lock, ArrowLeft } from "lucide-react";

import "./AdminLogin.css";

const AdminLogin = () => {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleAdminLogin = (e) => {
    e.preventDefault();
    setError("");

    // TEMPORARY FRONTEND DEMO CREDENTIALS.
    // Replace this check with Spring Boot authentication later.
    const DEMO_ADMIN_EMAIL = "admin@isl.com";
    const DEMO_ADMIN_PASSWORD = "Admin@123";

    if (
      email.trim().toLowerCase() !== DEMO_ADMIN_EMAIL ||
      password !== DEMO_ADMIN_PASSWORD
    ) {
      setError("Invalid admin email or password.");
      return;
    }

    // Clear any previous normal-user session for this demo login.
    localStorage.removeItem("token");

    localStorage.setItem(
      "user",
      JSON.stringify({
        userId: "demo-admin",
        fullName: "Administrator",
        email: DEMO_ADMIN_EMAIL,
        role: "ADMIN",
        authType: "DEMO",
      })
    );

    navigate("/admin/dashboard", { replace: true });
  };

  return (
    <main className="admin-login-page">
      <section className="admin-login-card">
        <div className="admin-login-icon">
          <ShieldCheck size={30} />
        </div>

        <h1>Admin Login</h1>

        <p className="admin-login-subtitle">
          Sign in to manage the ISL Translator system.
        </p>

        <form onSubmit={handleAdminLogin}>
          <label htmlFor="admin-email">Admin Email</label>

          <div className="admin-login-input-wrap">
            <Mail size={18} />
            <input
              id="admin-email"
              type="email"
              placeholder="Enter admin email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              autoComplete="username"
              required
            />
          </div>

          <label htmlFor="admin-password">Password</label>

          <div className="admin-login-input-wrap">
            <Lock size={18} />
            <input
              id="admin-password"
              type="password"
              placeholder="Enter admin password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              autoComplete="current-password"
              required
            />
          </div>

          {error && (
            <p className="admin-login-error" role="alert">
              {error}
            </p>
          )}

          <button type="submit" className="admin-login-submit">
            Sign In as Admin
          </button>
        </form>

        <Link to="/login" className="admin-login-back">
          <ArrowLeft size={16} />
          Back to User Login
        </Link>

        <p className="admin-login-demo-note">
          Temporary frontend demo login. Not for production use.
        </p>
      </section>
    </main>
  );
};

export default AdminLogin;