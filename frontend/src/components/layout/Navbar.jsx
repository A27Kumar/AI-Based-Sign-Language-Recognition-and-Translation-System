import { Link } from "react-router-dom";
import Button from "../ui/Button";
import "./Navbar.css";

const Navbar = () => {
  return (
    <header className="navbar">

      <div className="navbar-container">

        {/* ================= LOGO ================= */}

        <Link to="/" className="navbar-logo">
          <span className="navbar-logo-ai">ISL</span>{" "}
          <span className="navbar-logo-text">
            Translator
          </span>
        </Link>


        {/* ================= NAVIGATION ================= */}

        <nav className="navbar-links">

          <Link to="/" className="navbar-link">
            Home
          </Link>

          <Link to="/recognition" className="navbar-link">
            Recognition
          </Link>

          <Link to="/dashboard" className="navbar-link">
            Dashboard
          </Link>

          <Link to="/history" className="navbar-link">
            History
          </Link>

        </nav>


        {/* ================= AUTH BUTTONS ================= */}

        <div className="navbar-auth">

          <Link to="/login">
            <Button variant="secondary">
              Login
            </Button>
          </Link>

          <Link to="/register">
            <Button>
              Register
            </Button>
          </Link>

        </div>

      </div>

    </header>
  );
};

export default Navbar;