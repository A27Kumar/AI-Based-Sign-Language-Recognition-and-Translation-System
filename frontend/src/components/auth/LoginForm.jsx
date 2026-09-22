import { Link, useNavigate } from "react-router-dom";
import {
  Mail,
  Lock,
  Eye,
  EyeOff,
} from "lucide-react";
import { useState } from "react";
import axios from "axios";

import Button from "../ui/Button";
import Input from "../ui/Input";

import "./LoginForm.css";

const LoginForm = () => {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");

const handleLogin = async (e) => {
  e.preventDefault();

  setError("");

  if (!email || !password) {
    setError("Please enter email and password.");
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

  try {
    const response = await axios.post(
      "http://localhost:8080/api/auth/login",
      {
        email,
        password,
      }
    );

    const data = response.data;

    if (!data.success || !data.data?.token) {
      setError(data.message || "Login failed.");
      return;
    }

    const authData = data.data;

    // JWT token
    localStorage.setItem(
      "token",
      authData.token
    );

    // User information
    localStorage.setItem(
      "user",
      JSON.stringify({
        userId: authData.userId,
        fullName: authData.fullName,
        email: authData.email,
        role: authData.role,
      })
    );

    navigate("/dashboard");

  } catch (error) {
    console.error("Login Error:", error);

    if (error.response?.data?.message) {
      setError(error.response.data.message);
    } else {
      setError(
        "Unable to connect to backend. Please make sure the backend is running."
      );
    }
  }
};


  return (
    <div className="login-form">

      {/* =====================================================
          HEADING
      ====================================================== */}

      <div className="login-form-header">

        <div className="login-form-line" />

        <h2>
          Welcome Back 👋
        </h2>

        <p>
          Login to continue using ISL Translator.
        </p>

      </div>


      {/* =====================================================
          FORM
      ====================================================== */}

      <form
        onSubmit={handleLogin}
        className="login-form-fields"
      >

        {/* ===================================================
            EMAIL
        ==================================================== */}

        <div className="login-field">

          <label htmlFor="login-email">
            Email Address
          </label>

          <div className="login-input-wrapper">

            <Mail className="login-input-icon" size={18} />

            <Input
              id="login-email"
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="login-input"
            />

          </div>

        </div>


        {/* ===================================================
            PASSWORD
        ==================================================== */}

        <div className="login-field">

          <div className="login-password-header">

            <label htmlFor="login-password">
              Password
            </label>

            {/* 
              TODO:
              Forgot password backend functionality baad me
              backend ke endpoint ke according connect karenge.
            */}

            <button
              type="button"
              className="forgot-password"
            >
              Forgot Password?
            </button>

          </div>


          <div className="login-input-wrapper">

            <Lock className="login-input-icon" size={18} />

            <Input
              id="login-password"
              type={showPassword ? "text" : "password"}
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="login-input login-password-input"
            />


            {/* Show / Hide Password */}

            <button
              type="button"
              onClick={() =>
                setShowPassword(!showPassword)
              }
              className="password-toggle"
              aria-label={
                showPassword
                  ? "Hide password"
                  : "Show password"
              }
            >
              {showPassword ? (
                <EyeOff size={18} />
              ) : (
                <Eye size={18} />
              )}
            </button>

          </div>

        </div>


        {/* ===================================================
            REMEMBER ME
        ==================================================== */}

        <div className="remember-wrapper">

          <label className="remember-label">

            <input
              type="checkbox"
              className="remember-checkbox"
            />

            <span>
              Remember me
            </span>

          </label>

        </div>


        {/* ===================================================
            ERROR
        ==================================================== */}

        {error && (
          <div className="login-error">
            {error}
          </div>
        )}


        {/* ===================================================
            SIGN IN
        ==================================================== */}

        <Button
          type="submit"
          className="login-submit-button"
        >
          Sign In
        </Button>

      </form>


      {/* =====================================================
          DIVIDER
      ====================================================== */}

      <div className="login-divider">

        <div />

        <span>
          OR
        </span>

        <div />

      </div>


      {/* =====================================================
          REGISTER
      ====================================================== */}

      <p className="login-register-text">

        Don't have an account?{" "}

        <Link
          to="/register"
          className="login-register-link"
        >
          Create Account
        </Link>

      </p>


      {/* =====================================================
          SECURITY
      ====================================================== */}

      <p className="login-security">
        Your account information is securely protected.
      </p>

    </div>
  );
};

export default LoginForm;