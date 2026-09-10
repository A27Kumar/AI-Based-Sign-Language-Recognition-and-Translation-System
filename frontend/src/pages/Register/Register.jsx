import AuthBanner from "../../components/auth/AuthBanner";
import RegisterForm from "../../components/auth/RegisterForm";

import "./Register.css";

const Register = () => {
  return (
    <section className="register-page">

      {/* Background Decorations */}

      <div className="register-bg-shape register-bg-shape-one" />
      <div className="register-bg-shape register-bg-shape-two" />

      {/* Main Container */}

      <div className="register-container">

        {/* LEFT */}

        <div className="register-left">

          <div className="register-left-glow" />

          <div className="register-banner-wrapper">
            <AuthBanner />
          </div>

        </div>


        {/* RIGHT */}

        <div className="register-right">

          <div className="register-form-wrapper">
            <RegisterForm />
          </div>

        </div>

      </div>

    </section>
  );
};

export default Register;