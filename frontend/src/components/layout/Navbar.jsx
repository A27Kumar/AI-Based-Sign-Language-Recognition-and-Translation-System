
import { Link, useNavigate } from "react-router-dom";
import { ShieldCheck } from "lucide-react";
import Button from "../ui/Button";
import "./Navbar.css";

const Navbar = () => {
  const navigate = useNavigate();

  const handleProtectedNavigation = () => {
    navigate("/login");
  };

  return (
    <header className="navbar">
      <div className="navbar-container">
        {/* LOGO */}
        <Link to="/" className="navbar-logo">
          <span className="navbar-logo-ai">ISL</span>{" "}
          <span className="navbar-logo-text">Translator</span>
        </Link>

        {/* NAVIGATION */}
        <nav className="navbar-links">
          <Link to="/" className="navbar-link">
            Home
          </Link>

          <button
            type="button"
            onClick={handleProtectedNavigation}
            className="navbar-link navbar-nav-button"
          >
            Recognition
          </button>

          <button
            type="button"
            onClick={handleProtectedNavigation}
            className="navbar-link navbar-nav-button"
          >
            Dashboard
          </button>

          <button
            type="button"
            onClick={handleProtectedNavigation}
            className="navbar-link navbar-nav-button"
          >
            History
          </button>
        </nav>

        {/* AUTH BUTTONS */}
        <div className="navbar-auth">
          <Link to="/login">
            <Button variant="secondary">Login</Button>
          </Link>

          <Link to="/register">
            <Button>Register</Button>
          </Link>

          {/* ADMIN LOGIN */}
          <Link
            to="/admin/login"
            className="navbar-admin-link"
            aria-label="Admin Login"
          >
            <ShieldCheck size={16} />
            <span>Admin</span>
          </Link>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
