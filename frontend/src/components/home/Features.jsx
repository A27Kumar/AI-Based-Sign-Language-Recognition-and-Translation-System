import {
  Brain,
  Zap,
  ShieldCheck,
  ArrowUpRight,
} from "lucide-react";

import "./Features.css";

const features = [
  {
    icon: Brain,
    title: "Indian Sign Language Recognition",
    description:
      "Detect Indian Sign Language gestures accurately using advanced recognition models.",
  },
  {
    icon: Zap,
    title: "Real-Time Translation",
    description:
      "Convert recognized Indian Sign Language signs into readable text quickly with a smooth and responsive experience.",
  },
  {
    icon: ShieldCheck,
    title: "Secure & Reliable",
    description:
      "Keep recognition history and user information organized with a secure and reliable system.",
  },
];

const Features = () => {
  return (
    <section className="features-section">

      <div className="features-glow" />

      <div className="features-container">

        {/* ================= SECTION HEADING ================= */}

        <div className="features-heading">

          <span className="features-badge">
            Powerful Features
          </span>

          <h2 className="features-title">
            Why Choose Our{" "}
            <span>Indian Sign Language System?</span>
          </h2>

          <p className="features-description">
            Our Indian Sign Language Recognition system provides
            fast, accurate and accessible communication for everyone.
          </p>

        </div>


        {/* ================= FEATURE CARDS ================= */}

        <div className="features-grid">

          {features.map((feature, index) => {

            const Icon = feature.icon;

            return (
              <div
                key={index}
                className="feature-card"
              >

                {/* ICON + ARROW */}

                <div className="feature-card-top">

                  <div className="feature-icon">
                    <Icon size={30} />
                  </div>

                  <ArrowUpRight
                    size={23}
                    className="feature-arrow"
                  />

                </div>


                {/* CONTENT */}

                <div className="feature-content">

                  <h3>
                    {feature.title}
                  </h3>

                  <p>
                    {feature.description}
                  </p>

                </div>


                {/* BOTTOM LINE */}

                <div className="feature-bottom">
                  <div className="feature-line" />
                </div>

              </div>
            );
          })}

        </div>

      </div>

    </section>
  );
};

export default Features;