import { Link, useNavigate } from "react-router-dom";
import {
  User,
  Mail,
  Lock,
  Eye,
  EyeOff,
} from "lucide-react";
import { useState } from "react";

import Button from "../ui/Button";
import Input from "../ui/Input";

const RegisterForm = () => {
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const [error, setError] = useState("");

  const handleRegister = (e) => {
    e.preventDefault();

    setError("");

    // Empty fields
    if (!name || !email || !password || !confirmPassword) {
      setError("Please fill in all fields.");
      return;
    }

    // Email validation
    if (!email.includes("@")) {
      setError("Please enter a valid email.");
      return;
    }

    // Password validation
    if (password.length < 6) {
      setError("Password must be at least 6 characters.");
      return;
    }

    // Confirm password
    if (password !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    // Backend API can be connected here later
    navigate("/dashboard");
  };

  return (
    <div className="w-full">

      {/* ================= HEADING ================= */}
      <div className="mb-7">

        {/* Cyan line */}
        <div className="w-12 h-1 rounded-full bg-cyan-400 mb-5 shadow-[0_0_12px_rgba(34,211,238,0.6)]" />

        <h2 className="text-3xl sm:text-4xl font-bold text-white leading-tight">
          Create Account 🚀
        </h2>

        <p className="text-slate-400 text-sm sm:text-base mt-3">
          Create your account to start using AI Translator.
        </p>

      </div>


      {/* ================= FORM ================= */}
      <form
        onSubmit={handleRegister}
        className="space-y-4"
      >

        {/* FULL NAME */}
        <div>

          <label className="block text-sm font-medium text-slate-300 mb-2">
            Full Name
          </label>

          <div className="relative">

            <User
              size={18}
              className="
                absolute
                left-4
                top-1/2
                -translate-y-1/2
                text-slate-500
                z-10
                pointer-events-none
              "
            />

            <Input
              type="text"
              placeholder="Enter your full name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="
                w-full
                !h-12
                !pl-11
                !pr-4
                !rounded-xl
                !bg-slate-900/70
                !border
                !border-slate-700
                !text-white
                placeholder:!text-slate-600
                focus:!border-cyan-400
                focus:!ring-1
                focus:!ring-cyan-400/30
              "
            />

          </div>

        </div>


        {/* EMAIL */}
        <div>

          <label className="block text-sm font-medium text-slate-300 mb-2">
            Email Address
          </label>

          <div className="relative">

            <Mail
              size={18}
              className="
                absolute
                left-4
                top-1/2
                -translate-y-1/2
                text-slate-500
                z-10
                pointer-events-none
              "
            />

            <Input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="
                w-full
                !h-12
                !pl-11
                !pr-4
                !rounded-xl
                !bg-slate-900/70
                !border
                !border-slate-700
                !text-white
                placeholder:!text-slate-600
                focus:!border-cyan-400
                focus:!ring-1
                focus:!ring-cyan-400/30
              "
            />

          </div>

        </div>


        {/* PASSWORD */}
        <div>

          <label className="block text-sm font-medium text-slate-300 mb-2">
            Password
          </label>

          <div className="relative">

            <Lock
              size={18}
              className="
                absolute
                left-4
                top-1/2
                -translate-y-1/2
                text-slate-500
                z-10
                pointer-events-none
              "
            />

            <Input
              type={showPassword ? "text" : "password"}
              placeholder="Create a password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="
                w-full
                !h-12
                !pl-11
                !pr-11
                !rounded-xl
                !bg-slate-900/70
                !border
                !border-slate-700
                !text-white
                placeholder:!text-slate-600
                focus:!border-cyan-400
                focus:!ring-1
                focus:!ring-cyan-400/30
              "
            />

            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="
                absolute
                right-4
                top-1/2
                -translate-y-1/2
                text-slate-500
                hover:text-cyan-400
                transition
                z-10
              "
            >
              {showPassword ? (
                <EyeOff size={18} />
              ) : (
                <Eye size={18} />
              )}
            </button>

          </div>

        </div>


        {/* CONFIRM PASSWORD */}
        <div>

          <label className="block text-sm font-medium text-slate-300 mb-2">
            Confirm Password
          </label>

          <div className="relative">

            <Lock
              size={18}
              className="
                absolute
                left-4
                top-1/2
                -translate-y-1/2
                text-slate-500
                z-10
                pointer-events-none
              "
            />

            <Input
              type={showConfirmPassword ? "text" : "password"}
              placeholder="Confirm your password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              className="
                w-full
                !h-12
                !pl-11
                !pr-11
                !rounded-xl
                !bg-slate-900/70
                !border
                !border-slate-700
                !text-white
                placeholder:!text-slate-600
                focus:!border-cyan-400
                focus:!ring-1
                focus:!ring-cyan-400/30
              "
            />

            <button
              type="button"
              onClick={() =>
                setShowConfirmPassword(!showConfirmPassword)
              }
              className="
                absolute
                right-4
                top-1/2
                -translate-y-1/2
                text-slate-500
                hover:text-cyan-400
                transition
                z-10
              "
            >
              {showConfirmPassword ? (
                <EyeOff size={18} />
              ) : (
                <Eye size={18} />
              )}
            </button>

          </div>

        </div>


        {/* ERROR */}
        {error && (
          <div className="bg-red-500/10 border border-red-500/30 text-red-400 rounded-xl px-4 py-3 text-sm">
            {error}
          </div>
        )}


        {/* CREATE ACCOUNT */}
        <Button
          type="submit"
          className="
            w-full
            !h-12
            !rounded-xl
            text-sm
            sm:text-base
            font-semibold
            !mt-6
          "
        >
          Create Account
        </Button>

      </form>


      {/* LOGIN LINK */}
      <p className="text-center text-slate-400 text-sm mt-6">

        Already have an account?{" "}

        <Link
          to="/login"
          className="
            text-cyan-400
            font-semibold
            hover:text-cyan-300
            hover:underline
            transition
          "
        >
          Sign In
        </Link>

      </p>


      {/* SECURITY */}
      <p className="text-center text-xs text-slate-600 mt-5">
        Your account information is securely protected.
      </p>

    </div>
  );
};

export default RegisterForm;