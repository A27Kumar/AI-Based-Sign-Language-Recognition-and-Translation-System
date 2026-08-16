import {
  Brain,
  Zap,
  ShieldCheck,
  ArrowUpRight,
} from "lucide-react";

const features = [
  {
    icon: Brain,
    title: "AI Recognition",
    description:
      "Detect sign language gestures accurately using advanced AI-powered recognition models.",
  },
  {
    icon: Zap,
    title: "Real-Time Translation",
    description:
      "Convert recognized signs into readable text quickly with a smooth and responsive experience.",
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
    <section
      className="
        relative
        w-full
        overflow-hidden
        px-6
        pb-32
        lg:px-10
        lg:pb-36
        xl:px-14
      "
    >
      {/* Background Glow */}
      <div
        className="
          pointer-events-none
          absolute
          left-1/2
          top-0
          h-[350px]
          w-[750px]
          -translate-x-1/2
          rounded-full
          bg-cyan-500/10
          blur-[130px]
        "
      />

      {/* Main Container */}
      <div className="relative mx-auto w-full max-w-[1450px]">

        {/* ================= SECTION HEADING ================= */}
        <div className="mx-auto w-full max-w-5xl text-center">

          {/* Badge */}
          <span
            className="
              inline-flex
              items-center
              rounded-full
              border
              border-cyan-400/20
              bg-cyan-500/10
              px-5
              py-2
              text-sm
              font-semibold
              text-cyan-400
            "
          >
            Powerful Features
          </span>

          {/* Heading */}
          <h2
            className="
              mt-6
              text-4xl
              font-extrabold
              leading-tight
              text-white
              md:text-5xl
              lg:text-6xl
            "
          >
            Why Choose Our{" "}
            <span className="text-cyan-400">
              AI System?
            </span>
          </h2>

          {/* Description */}
          <p
            className="
              mx-auto
              mt-5
              max-w-3xl
              text-base
              leading-7
              text-slate-400
              md:text-lg
            "
          >
            Our AI-powered Sign Language Recognition system provides
            fast, accurate and accessible communication for everyone.
          </p>
        </div>

        {/* ================= FEATURE CARDS ================= */}
        <div
          className="
            mt-14
            grid
            w-full
            grid-cols-1
            gap-6
            md:grid-cols-2
            lg:grid-cols-3
            lg:gap-8
            px-4
            lg:px-6
          "
        >
          {features.map((feature, index) => {
            const Icon = feature.icon;

            return (
              <div
                key={index}
                className="
                  group
                  flex
                  min-h-[280px]
                  w-full
                  flex-col
                  rounded-3xl
                  border
                  border-slate-800
                  bg-slate-900
                  p-8
                  transition-all
                  duration-300
                  hover:-translate-y-2
                  hover:border-cyan-400/50
                  hover:shadow-[0_20px_60px_rgba(8,145,178,0.15)]
                  lg:p-9
                "
              >
                {/* Icon + Arrow */}
                <div className="flex items-center justify-between">

                  <div
                    className="
                      flex
                      h-16
                      w-16
                      items-center
                      justify-center
                      rounded-2xl
                      border
                      border-cyan-400/10
                      bg-cyan-500/10
                      transition-all
                      duration-300
                      group-hover:bg-cyan-500/20
                    "
                  >
                    <Icon
                      size={30}
                      className="text-cyan-400"
                    />
                  </div>

                  <ArrowUpRight
                    size={23}
                    className="
                      text-slate-600
                      transition-all
                      duration-300
                      group-hover:-translate-y-1
                      group-hover:translate-x-1
                      group-hover:text-cyan-400
                    "
                  />
                </div>

                {/* Card Content */}
                <div className="mt-7">

                  <h3
                    className="
                      text-xl
                      font-bold
                      text-white
                      lg:text-2xl
                    "
                  >
                    {feature.title}
                  </h3>

                  <p
                    className="
                      mt-3
                      max-w-xl
                      text-sm
                      leading-7
                      text-slate-400
                      lg:text-base
                    "
                  >
                    {feature.description}
                  </p>

                </div>

                {/* Bottom Line */}
                <div className="mt-auto pt-8">

                  <div
                    className="
                      h-px
                      w-full
                      bg-slate-800
                      transition
                      duration-300
                      group-hover:bg-cyan-400/30
                    "
                  />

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