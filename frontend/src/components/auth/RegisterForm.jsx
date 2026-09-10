import { Link, useNavigate } from "react-router-dom";
import {
  User,
  Mail,
  Lock,
  Eye,
  EyeOff,
  ShieldCheck,
} from "lucide-react";
import { useState } from "react";

import "./RegisterForm.css";

const RegisterForm = () => {
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const [error, setError] = useState("");

  /* =====================================================
     REGISTER HANDLER
  ====================================================== */

  const handleRegister = async (e) => {
    e.preventDefault();

    setError("");

    /* ================= FRONTEND VALIDATION ================= */

    if (!name || !email || !password || !confirmPassword) {
      setError("Please fill in all fields.");
      return;
    }

    if (!email.includes("@")) {
      setError("Please enter a valid email.");
      return;
    }

    if (password.length < 6) {
      setError("Password must be at least 6 characters.");
      return;
    }

    if (password !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    /* =====================================================
       BACKEND API INTEGRATION

       IMPORTANT:
       Friend ke backend se Register API milne ke baad
       niche API URL aur response handling add karna.

       Example:

       const response = await fetch("BACKEND_REGISTER_API_URL", {
         method: "POST",
         headers: {
           "Content-Type": "application/json",
         },
         body: JSON.stringify({
           name,
           email,
           password,
         }),
       });

       const data = await response.json();

       if (!response.ok) {
         setError(data.message || "Registration failed.");
         return;
       }

       ===================================================== */

    // TEMPORARY FLOW
    // Backend connect hone ke baad isko remove karna.
    navigate("/dashboard");
  };

  return (
    <div className="register-form">

      {/* ================= HEADING ================= */}

      <div className="register-form-heading">

        <div className="register-accent-line" />

        <h2>
          Create Account 🚀
        </h2>

        <p>
          Create your account to start using ISL Translator.
        </p>

      </div>


      {/* ================= FORM ================= */}

      <form
        onSubmit={handleRegister}
        className="register-form-fields"
      >

        {/* ================= FULL NAME ================= */}

        <div className="register-field">

          <label>
            Full Name
          </label>

          <div className="register-input-wrapper">

            <User className="register-input-icon" size={18} />

            <input
              type="text"
              placeholder="Enter your full name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="register-input"
            />

          </div>

        </div>


        {/* ================= EMAIL ================= */}

        <div className="register-field">

          <label>
            Email Address
          </label>

          <div className="register-input-wrapper">

            <Mail className="register-input-icon" size={18} />

            <input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="register-input"
            />

          </div>

        </div>


        {/* ================= PASSWORD ================= */}

        <div className="register-field">

          <label>
            Password
          </label>

          <div className="register-input-wrapper">

            <Lock className="register-input-icon" size={18} />

            <input
              type={showPassword ? "text" : "password"}
              placeholder="Create a password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="register-input register-password-input"
            />

            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="register-password-toggle"
            >
              {showPassword ? (
                <EyeOff size={18} />
              ) : (
                <Eye size={18} />
              )}
            </button>

          </div>

        </div>


        {/* ================= CONFIRM PASSWORD ================= */}

        <div className="register-field">

          <label>
            Confirm Password
          </label>

          <div className="register-input-wrapper">

            <Lock className="register-input-icon" size={18} />

            <input
              type={showConfirmPassword ? "text" : "password"}
              placeholder="Confirm your password"
              value={confirmPassword}
              onChange={(e) =>
                setConfirmPassword(e.target.value)
              }
              className="register-input register-password-input"
            />

            <button
              type="button"
              onClick={() =>
                setShowConfirmPassword(!showConfirmPassword)
              }
              className="register-password-toggle"
            >
              {showConfirmPassword ? (
                <EyeOff size={18} />
              ) : (
                <Eye size={18} />
              )}
            </button>

          </div>

        </div>


        {/* ================= ERROR ================= */}

        {error && (
          <div className="register-error">
            {error}
          </div>
        )}


        {/* ================= CREATE ACCOUNT ================= */}

        <button
          type="submit"
          className="register-submit-button"
        >
          Create Account
        </button>

      </form>


      {/* ================= LOGIN LINK ================= */}

      <p className="register-login-link">

        Already have an account?{" "}

        <Link to="/login">
          Sign In
        </Link>

      </p>


      {/* ================= SECURITY ================= */}

      <div className="register-security">

        <ShieldCheck size={14} />

        <span>
          Your account information is securely protected.
        </span>

      </div>

    </div>
  );
};

export default RegisterForm;