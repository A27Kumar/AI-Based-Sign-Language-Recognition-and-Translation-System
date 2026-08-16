import { ScanSearch, Sparkles } from "lucide-react";

const RecognitionHeader = () => {
  return (
    <div className="w-full">

      <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6">

        {/* ================= LEFT ================= */}
        <div className="min-w-0">

          <div className="flex items-center gap-2 mb-3">
            <ScanSearch
              size={18}
              className="text-cyan-400"
            />

            <span className="text-cyan-400 text-xs sm:text-sm font-semibold uppercase tracking-[2.5px]">
              AI Recognition
            </span>
          </div>


          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight leading-tight">
            Sign Language Recognition
          </h1>


          <p className="text-slate-400 mt-3 text-sm sm:text-base lg:text-lg max-w-3xl leading-7">
            Detect hand gestures in real-time using AI and
            translate them into meaningful text.
          </p>

        </div>


        {/* ================= RIGHT BADGE ================= */}
        <div className="
          flex
          items-center
          gap-3
          w-fit
          shrink-0
          px-4
          py-3
          rounded-2xl
          bg-cyan-500/10
          border
          border-cyan-400/20
        ">

          <div className="
            w-9
            h-9
            rounded-xl
            bg-cyan-500/10
            border
            border-cyan-400/10
            flex
            items-center
            justify-center
          ">
            <Sparkles
              size={18}
              className="text-cyan-400"
            />
          </div>


          <div>
            <p className="text-cyan-300 text-sm font-semibold">
              AI Powered
            </p>

            <p className="text-slate-500 text-[11px] mt-0.5">
              Real-time Recognition
            </p>
          </div>

        </div>

      </div>

    </div>
  );
};

export default RecognitionHeader;