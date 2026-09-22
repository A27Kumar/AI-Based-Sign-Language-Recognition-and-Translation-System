import AuthBanner from "../../components/auth/AuthBanner";
import LoginForm from "../../components/auth/LoginForm";


import "./Login.css";

const Login = () => {
  return (
    <main className="login-page">

      {/* Decorative Background */}
      <div className="login-bg-shape login-bg-shape-one" />
      <div className="login-bg-shape login-bg-shape-two" />

      {/* =====================================================
          MAIN LOGIN CONTAINER
      ====================================================== */}

      <section className="login-container">

        {/* =====================================================
            LEFT SIDE - BRAND / INFORMATION
        ====================================================== */}

        <div className="login-left">

          <div className="login-left-glow" />

          <div className="login-banner-wrapper">
            <AuthBanner />
          </div>

        </div>


        {/* =====================================================
            RIGHT SIDE - LOGIN FORM
        ====================================================== */}

        <div className="login-right">

          <div className="login-form-wrapper">

            {/*
              IMPORTANT:
              Actual login form is inside LoginForm.jsx.

              BACKEND API:
              Login API integration will be added inside
              LoginForm.jsx submit handler later.

              Example:
              POST /api/auth/login

              Do NOT add backend login request here.
            */}

            <LoginForm />

          </div>

        </div>

      </section>

    </main>
  );
};

export default Login;