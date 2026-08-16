import {
  Languages,
  CheckCircle2,
  Loader2,
  ScanSearch,
  Target,
} from "lucide-react";

const ResultPanel = ({ prediction }) => {
  return (
    <div
      className="
        w-full
        h-full
        min-h-[500px]
        bg-slate-900
        border
        border-slate-800
        rounded-3xl
        overflow-hidden
        shadow-xl
      "
    >

      {/* =====================================================
          HEADER
      ====================================================== */}
      <div
        className="
          flex
          items-center
          justify-between
          px-6
          sm:px-7
          py-5
          border-b
          border-slate-800
        "
      >

        <div className="flex items-center gap-3">

          <div
            className="
              w-10
              h-10
              rounded-xl
              bg-cyan-500/10
              border
              border-cyan-400/10
              flex
              items-center
              justify-center
            "
          >
            <ScanSearch
              size={19}
              className="text-cyan-400"
            />
          </div>

          <div>
            <h2 className="text-lg sm:text-xl font-bold text-white">
              Prediction Result
            </h2>

            <p className="text-slate-500 text-xs sm:text-sm mt-1">
              AI recognition output
            </p>
          </div>

        </div>


        {/* Status */}
        <div
          className={`
            flex
            items-center
            gap-2
            px-3
            py-2
            rounded-xl
            border
            ${
              prediction.loading
                ? "bg-cyan-500/10 border-cyan-400/20"
                : prediction.text
                ? "bg-green-500/10 border-green-500/20"
                : "bg-slate-800 border-slate-700"
            }
          `}
        >

          {prediction.loading ? (
            <>
              <Loader2
                size={16}
                className="text-cyan-400 animate-spin"
              />

              <span className="text-cyan-400 text-xs font-semibold">
                Processing
              </span>
            </>
          ) : prediction.text ? (
            <>
              <CheckCircle2
                size={16}
                className="text-green-400"
              />

              <span className="text-green-400 text-xs font-semibold">
                Complete
              </span>
            </>
          ) : (
            <>
              <span className="w-2 h-2 rounded-full bg-slate-500" />

              <span className="text-slate-500 text-xs font-semibold">
                Waiting
              </span>
            </>
          )}

        </div>

      </div>


      {/* =====================================================
          CONTENT
      ====================================================== */}
      <div
        className="
          p-6
          sm:p-7
          flex
          flex-col
          gap-5
        "
      >

        {/* =================================================
            RECOGNIZED TEXT
        ================================================== */}
        <div>

          <div className="flex items-center justify-between mb-2">

            <p className="text-slate-400 text-sm font-medium">
              Recognized Text
            </p>

            <span className="text-[10px] uppercase tracking-wider text-slate-600">
              Output
            </span>

          </div>


          <div
            className="
              min-h-[88px]
              flex
              items-center
              bg-slate-800/60
              border
              border-slate-700/70
              rounded-2xl
              px-5
              py-4
            "
          >

            {prediction.loading ? (
              <div className="flex items-center gap-3">

                <Loader2
                  size={18}
                  className="text-cyan-400 animate-spin"
                />

                <span className="text-slate-400">
                  Predicting sign...
                </span>

              </div>
            ) : prediction.text ? (

              <p className="text-white text-xl sm:text-2xl font-bold">
                {prediction.text}
              </p>

            ) : (

              <div className="flex items-center gap-3">

                <ScanSearch
                  size={19}
                  className="text-slate-600"
                />

                <p className="text-slate-500 text-sm">
                  Waiting for prediction...
                </p>

              </div>

            )}

          </div>

        </div>


        {/* =================================================
            CONFIDENCE
        ================================================== */}
        <div>

          <div className="flex items-center justify-between mb-2">

            <div className="flex items-center gap-2">

              <Target
                size={16}
                className="text-cyan-400"
              />

              <p className="text-slate-400 text-sm font-medium">
                Confidence
              </p>

            </div>

            <span className="text-[10px] uppercase tracking-wider text-slate-600">
              Accuracy
            </span>

          </div>


          <div
            className="
              bg-slate-800/60
              border
              border-slate-700/70
              rounded-2xl
              px-5
              py-4
            "
          >

            <div className="flex items-center justify-between">

              <p className="text-cyan-400 text-2xl font-bold">
                {prediction.loading
                  ? "..."
                  : prediction.confidence || "--"}
              </p>

              {!prediction.loading &&
                prediction.confidence && (
                  <span className="
                    px-3
                    py-1.5
                    rounded-lg
                    bg-green-500/10
                    border
                    border-green-500/10
                    text-green-400
                    text-xs
                    font-semibold
                  ">
                    High Confidence
                  </span>
                )}

            </div>


            {/* Progress */}
            <div className="mt-4">

              <div className="
                w-full
                h-2
                bg-slate-700
                rounded-full
                overflow-hidden
              ">

                <div
                  className="
                    h-full
                    rounded-full
                    bg-cyan-400
                    transition-all
                    duration-700
                  "
                  style={{
                    width:
                      prediction.confidence || "0%",
                  }}
                />

              </div>

            </div>

          </div>

        </div>


        {/* =================================================
            TRANSLATION
        ================================================== */}
        <div>

          <div className="flex items-center gap-2 mb-2">

            <Languages
              size={17}
              className="text-cyan-400"
            />

            <p className="text-slate-400 text-sm font-medium">
              Translation
            </p>

          </div>


          <div
            className="
              min-h-[100px]
              flex
              items-center
              bg-slate-800/60
              border
              border-slate-700/70
              rounded-2xl
              px-5
              py-4
            "
          >

            {prediction.loading ? (

              <div className="flex items-center gap-3">

                <Loader2
                  size={18}
                  className="text-cyan-400 animate-spin"
                />

                <span className="text-slate-400">
                  Preparing translation...
                </span>

              </div>

            ) : prediction.translation ? (

              <p className="text-white text-2xl font-semibold">
                {prediction.translation}
              </p>

            ) : (

              <p className="text-slate-500 text-sm">
                Translation will appear here after recognition.
              </p>

            )}

          </div>

        </div>


        {/* =================================================
            BOTTOM STATUS
        ================================================== */}
        <div
          className="
            mt-auto
            pt-4
            border-t
            border-slate-800
            flex
            items-center
            justify-between
          "
        >

          <div className="flex items-center gap-2">

            <span
              className={`
                w-2
                h-2
                rounded-full
                ${
                  prediction.loading
                    ? "bg-cyan-400 animate-pulse"
                    : prediction.text
                    ? "bg-green-400"
                    : "bg-slate-600"
                }
              `}
            />

            <span className="text-slate-500 text-xs">
              {prediction.loading
                ? "AI is processing your sign..."
                : prediction.text
                ? "Recognition completed successfully"
                : "Ready for recognition"}
            </span>

          </div>

          <span className="hidden sm:block text-slate-600 text-xs">
            AI Recognition Engine
          </span>

        </div>

      </div>

    </div>
  );
};

export default ResultPanel;