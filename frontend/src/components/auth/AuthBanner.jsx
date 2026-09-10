import {
  Sparkles,
  Zap,
  ShieldCheck,
} from "lucide-react";

import AuthLogo from "./AuthLogo";
import "./AuthBanner.css";

const AuthBanner = () => {
  return (
    <div className="auth-banner">

      {/* =====================================================
          DECORATIVE BACKGROUND
      ====================================================== */}

      <div className="auth-banner-ring" />

      <div className="auth-banner-glow" />


      <div className="auth-banner-content">

        {/* =====================================================
            LOGO
        ====================================================== */}

        <AuthLogo />


        {/* =====================================================
            BADGE
        ====================================================== */}

        <div className="auth-banner-badge">

          <Sparkles size={15} />

          <span>
            Indian Sign Language Communication
          </span>

        </div>


        {/* =====================================================
            HEADING
        ====================================================== */}

        <h1 className="auth-banner-title">

          Welcome to

          <br />

          <span className="auth-banner-highlight">
            Indian Sign Language
          </span>

          <br />

          <span className="auth-banner-dark">
            Recognition
          </span>

        </h1>


        {/* =====================================================
            DESCRIPTION
        ====================================================== */}

        <p className="auth-banner-description">
          Experience real-time communication with accurate
          Indian Sign Language recognition and seamless
          translation.
        </p>


        {/* =====================================================
            STATS
        ====================================================== */}

        <div className="auth-banner-stats">

          {/* Accuracy */}

          <div className="auth-stat">

            <div className="auth-stat-icon">
              <Zap size={23} />
            </div>

            <div>

              <h3>
                98%
              </h3>

              <p>
                Recognition Accuracy
              </p>

            </div>

          </div>


          {/* Indian Sign Language */}

          <div className="auth-stat">

            <div className="auth-stat-icon">
              <ShieldCheck size={23} />
            </div>

            <div>

              <h3>
                ISL
              </h3>

              <p>
                Recognition System
              </p>

            </div>

          </div>

        </div>


        {/* =====================================================
            BOTTOM STATUS
        ====================================================== */}

        <div className="auth-banner-status">

          <span className="auth-status-dot" />

          <span>
            Fast • Accurate • Accessible Communication
          </span>

        </div>

      </div>

    </div>
  );
};

export default AuthBanner;