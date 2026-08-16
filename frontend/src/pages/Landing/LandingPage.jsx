import Button from "../../components/ui/Button";
import Features from "../../components/home/Features";

const LandingPage = () => {
  return (
    <div className="w-full bg-slate-950 text-white">

      {/* ================= HERO SECTION ================= */}
      <section className="relative w-full px-6 pt-20 lg:px-10 lg:pt-24 xl:px-14">

        <div className="mx-auto w-full max-w-[1550px]">

          <div className="grid grid-cols-1 items-center gap-16 lg:grid-cols-2 lg:gap-24">

            {/* ================= LEFT CONTENT ================= */}
            <div className="w-full max-w-2xl">

              <p className="mb-6 text-sm font-semibold uppercase tracking-[4px] text-cyan-400 md:text-base">
                AI Powered Communication
              </p>

              <h1 className="text-5xl font-extrabold leading-[1.08] md:text-6xl lg:text-7xl">
                AI Based
                <br />

                <span className="text-cyan-400 drop-shadow-[0_0_18px_rgba(34,211,238,0.8)]">
                  Sign Language
                </span>

                <br />

                Translator
              </h1>

              <p className="mt-8 max-w-xl text-lg leading-8 text-slate-400 lg:text-xl">
                Break communication barriers with real-time AI powered
                Sign Language Recognition and Translation.
              </p>

              <div className="mt-10 flex flex-wrap items-center gap-5">

                <Button>
                  🚀 Get Started
                </Button>

                <Button variant="secondary">
                  Learn More
                </Button>

              </div>

            </div>


            {/* ================= RIGHT IMAGE ================= */}
            <div className="relative flex w-full items-center justify-center lg:justify-end">

              {/* Glow */}
              <div
                className="
                  pointer-events-none
                  absolute
                  h-[320px]
                  w-[320px]
                  rounded-full
                  bg-cyan-500/20
                  blur-[110px]
                  lg:h-[450px]
                  lg:w-[450px]
                "
              />

              {/* Image */}
              <img
                src="https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=900"
                alt="AI Sign Language"
                className="
                  relative
                  block
                  w-full
                  max-w-[560px]
                  rounded-3xl
                  border
                  border-cyan-400/70
                  object-cover
                  shadow-[0_0_40px_rgba(34,211,238,0.35)]
                  lg:max-w-[620px]
                "
              />

            </div>

          </div>

        </div>

      </section>


      {/* ================= HERO → FEATURES GAP ================= */}
      <div className="h-15 lg:h-20" />


      {/* ================= FEATURES SECTION ================= */}
      <Features />

    </div>
  );
};

export default LandingPage;