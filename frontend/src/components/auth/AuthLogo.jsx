import { Link } from "react-router-dom";

import "./AuthLogo.css";

const AuthLogo = () => {
  return (
    <Link
      to="/"
      className="auth-logo"
    >

      {/* Logo Icon */}
      <div className="auth-logo-icon">
        ISL
      </div>


      {/* Logo Text */}
      <div className="auth-logo-content">

        <h2>
          ISL Translator
        </h2>

        <p>
          Indian Sign Language Recognition
        </p>

      </div>

    </Link>
  );
};

export default AuthLogo;