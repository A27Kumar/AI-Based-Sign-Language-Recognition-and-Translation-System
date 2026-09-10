import { Link } from "react-router-dom";

import "./Footer.css";

const Footer = () => {
  return (
    <footer className="footer">

      <div className="footer-container">

        <div className="footer-grid">

          {/* ================= LOGO / ABOUT ================= */}

          <div className="footer-about">

            <Link to="/" className="footer-logo">
              <span>ISL</span>{" "}
              <strong>Translator</strong>
            </Link>

            <p>
              Indian Sign Language Recognition &
              Translation System for seamless communication.
            </p>

          </div>


          {/* ================= QUICK LINKS ================= */}

          <div className="footer-column">

            <h3>
              Quick Links
            </h3>

            <nav className="footer-links">

              <Link to="/">
                Home
              </Link>

              <Link to="/recognition">
                Recognition
              </Link>

              <Link to="/dashboard">
                Dashboard
              </Link>

              <Link to="/history">
                History
              </Link>

            </nav>

          </div>


          {/* ================= CONTACT ================= */}

          <div className="footer-column">

            <h3>
              Contact
            </h3>

            <p className="footer-contact">
              support@aitranslator.com
            </p>

            <p className="footer-project">
              Indian Sign Language Project
            </p>

          </div>

        </div>


        {/* ================= COPYRIGHT ================= */}

        <div className="footer-bottom">

          <p>
            © 2026 Indian Sign Language Recognition &
            Translation System. All Rights Reserved.
          </p>

        </div>

      </div>

    </footer>
  );
};

export default Footer;