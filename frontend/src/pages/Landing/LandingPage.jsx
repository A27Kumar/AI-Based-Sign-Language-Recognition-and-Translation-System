import Button from "../../components/ui/Button";
import Features from "../../components/home/Features";
import "./LandingPage.css";

const LandingPage = () => {
  return (
    <div className="landing-page">

      {/* =====================================================
          HERO SECTION
          UI ONLY — NO BACKEND/API CONNECTION HERE
      ====================================================== */}

      <section className="landing-hero">

        <div className="landing-container">

          <div className="hero-grid">

            {/* ================= LEFT CONTENT ================= */}

            <div className="hero-content">

              <p className="hero-eyebrow">
                Indian Sign Language Communication
              </p>

              <h1 className="hero-title">
                Indian
                <br />

                <span className="hero-highlight">
                  Sign Language
                </span>

                <br />

                Translator
              </h1>

              <p className="hero-description">
                Break communication barriers with real-time Indian Sign
                Language Recognition and Translation.
              </p>


              {/* ================= ACTION BUTTONS ================= */}

              <div className="hero-buttons">

                {/* 
                  FUTURE BACKEND/ROUTING:
                  Get Started button can navigate to /recognition
                  where camera/image recognition API will be connected.
                */}

                <Button>
                  🚀 Get Started
                </Button>


                {/* 
                  FUTURE:
                  Learn More can scroll to Features section.
                */}

                <Button variant="secondary">
                  Learn More
                </Button>

              </div>

            </div>


            {/* ================= RIGHT IMAGE ================= */}

            <div className="hero-image-wrapper">

              <div className="hero-glow" />

              <img
                src="https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=900"
                alt="Indian Sign Language"
                className="hero-image"
              />

            </div>

          </div>

        </div>

      </section>


      {/* =====================================================
          HERO → FEATURES
      ====================================================== */}

      <div className="hero-features-space" />


      {/* =====================================================
          FEATURES SECTION
          UI ONLY — NO BACKEND/API CONNECTION
      ====================================================== */}

      <Features />

    </div>
  );
};

export default LandingPage;