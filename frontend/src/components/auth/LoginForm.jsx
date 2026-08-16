import { Link, useNavigate } from "react-router-dom";
import {
  Mail,
  Lock,
  Eye,
  EyeOff,
} from "lucide-react";
import { useState } from "react";

import Button from "../ui/Button";
import Input from "../ui/Input";

const LoginForm = () => {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");

  const handleLogin = (e) => {
    e.preventDefault();

    setError("");

    // Validation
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

    // Backend integration later
    navigate("/dashboard");
  };

  return (
    <div className="w-full">

      {/* Heading */}
      <div className="mb-8">

        {/* Cyan line */}
        <div className="w-12 h-1 rounded-full bg-cyan-400 mb-5 shadow-[0_0_12px_rgba(34,211,238,0.6)]" />

        <h2 className="text-3xl sm:text-4xl font-bold text-white leading-tight">
          Welcome Back 👋
        </h2>

        <p className="text-slate-400 text-sm sm:text-base mt-3">
          Login to continue using AI Translator.
        </p>

      </div>

      {/* Form */}
      <form
        onSubmit={handleLogin}
        className="space-y-5"
      >

        {/* EMAIL */}
        <div>

          <label className="block text-sm font-medium text-slate-300 mb-2">
            Email Address
          </label>

          <div className="relative">

            <Mail
              size={18}
              className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500 z-10 pointer-events-none"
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

          <div className="flex items-center justify-between mb-2">

            <label className="text-sm font-medium text-slate-300">
              Password
            </label>

            <button
              type="button"
              className="text-xs sm:text-sm text-cyan-400 hover:text-cyan-300 transition"
            >
              Forgot Password?
            </button>

          </div>

          <div className="relative">

            <Lock
              size={18}
              className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500 z-10 pointer-events-none"
            />

            <Input
              type={showPassword ? "text" : "password"}
              placeholder="Enter your password"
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
              onClick={() =>
                setShowPassword(!showPassword)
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
              {showPassword ? (
                <EyeOff size={18} />
              ) : (
                <Eye size={18} />
              )}
            </button>

          </div>

        </div>

        {/* Remember */}
        <div className="flex items-center pt-1">

          <label className="flex items-center gap-2.5 text-sm text-slate-400 cursor-pointer">

            <input
              type="checkbox"
              className="w-4 h-4 accent-cyan-400 cursor-pointer"
            />

            Remember me

          </label>

        </div>

        {/* Error */}
        {error && (
          <div className="rounded-xl border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-400">
            {error}
          </div>
        )}

        {/* SIGN IN */}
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
          Sign In
        </Button>

      </form>

      {/* Divider */}
      <div className="flex items-center gap-4 my-6">

        <div className="flex-1 h-px bg-slate-800" />

        <span className="text-xs text-slate-600">
          OR
        </span>

        <div className="flex-1 h-px bg-slate-800" />

      </div>

      {/* Register */}
      <p className="text-center text-sm text-slate-400">

        Don't have an account?{" "}

        <Link
          to="/register"
          className="font-semibold text-cyan-400 hover:text-cyan-300 hover:underline transition"
        >
          Create Account
        </Link>

      </p>

      {/* Security */}
      <p className="text-center text-xs text-slate-600 mt-5">
        Your account information is securely protected.
      </p>

    </div>
  );
};

export default LoginForm;