import {
  Sparkles,
  Zap,
  ShieldCheck,
} from "lucide-react";

import AuthLogo from "./AuthLogo";

const AuthBanner = () => {
  return (
    <div className="relative h-full flex items-center">

      {/* Decorative Glow */}
      <div className="absolute -top-32 -right-32 w-[380px] h-[380px] rounded-full border-[60px] border-cyan-400/5 blur-sm pointer-events-none" />

      <div className="absolute -bottom-32 -left-32 w-[400px] h-[250px] rounded-full bg-cyan-400/10 blur-[90px] pointer-events-none" />

      <div className="relative z-10 w-full">

        {/* Logo */}
        <AuthLogo />

        {/* Badge */}
        <div className="inline-flex items-center gap-2 mt-8 px-4 py-2 rounded-full border border-cyan-400/20 bg-cyan-400/10 text-cyan-400 text-xs sm:text-sm font-medium">
          <Sparkles size={15} />
          AI Powered Communication
        </div>

        {/* Heading */}
        <h1 className="mt-7 text-4xl sm:text-5xl lg:text-[54px] font-extrabold leading-[1.12] tracking-tight">

          Welcome to

          <br />

          <span className="text-cyan-400 drop-shadow-[0_0_22px_rgba(34,211,238,0.35)]">
            AI Sign Language
          </span>

          <br />

          <span className="text-white">
            Recognition
          </span>

        </h1>

        {/* Description */}
        <p className="mt-6 max-w-[520px] text-base sm:text-lg leading-7 text-slate-400">
          Experience real-time AI powered communication
          with accurate sign language recognition and
          seamless translation.
        </p>

        {/* Stats */}
        <div className="mt-9 flex flex-wrap items-center gap-8">

          {/* Accuracy */}
          <div className="flex items-center gap-3">

            <div className="w-12 h-12 rounded-xl border border-cyan-400/30 bg-cyan-400/10 flex items-center justify-center shrink-0">
              <Zap
                size={23}
                className="text-cyan-400"
              />
            </div>

            <div>
              <h3 className="text-2xl font-bold text-white leading-none">
                98%
              </h3>

              <p className="text-xs text-slate-400 mt-1">
                Recognition Accuracy
              </p>
            </div>

          </div>

          {/* AI */}
          <div className="flex items-center gap-3">

            <div className="w-12 h-12 rounded-xl border border-cyan-400/30 bg-cyan-400/10 flex items-center justify-center shrink-0">
              <ShieldCheck
                size={23}
                className="text-cyan-400"
              />
            </div>

            <div>
              <h3 className="text-2xl font-bold text-white leading-none">
                AI
              </h3>

              <p className="text-xs text-slate-400 mt-1">
                Powered System
              </p>
            </div>

          </div>

        </div>

        {/* Bottom line */}
        <div className="mt-8 flex items-center gap-2 text-xs text-slate-500">

          <span className="w-2 h-2 rounded-full bg-cyan-400 shadow-[0_0_10px_rgba(34,211,238,0.8)]" />

          Fast • Accurate • Accessible Communication

        </div>

      </div>
    </div>
  );
};

export default AuthBanner;