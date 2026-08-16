import { Sparkles } from "lucide-react";

const DashboardHeader = () => {
  return (
    <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6">

      {/* Left */}
      <div>

        <p className="text-cyan-400 text-xs sm:text-sm font-semibold uppercase tracking-[3px] mb-3">
          AI Sign Language System
        </p>

        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight">
          Welcome Back 👋
        </h1>

        <p className="text-slate-400 mt-3 text-sm sm:text-base lg:text-lg max-w-2xl leading-7">
          Manage your sign language recognition and translation
          activities from one powerful dashboard.
        </p>

      </div>


      {/* AI Status */}
      <div className="hidden sm:flex items-center gap-3 px-4 py-3 rounded-2xl bg-cyan-500/10 border border-cyan-400/20">

        <div className="w-9 h-9 rounded-xl bg-cyan-500/10 flex items-center justify-center">
          <Sparkles
            size={19}
            className="text-cyan-400"
          />
        </div>

        <div>
          <p className="text-cyan-300 text-sm font-semibold">
            AI Powered
          </p>

          <p className="text-slate-500 text-[11px] mt-0.5">
            Recognition System
          </p>
        </div>

      </div>

    </div>
  );
};

export default DashboardHeader;