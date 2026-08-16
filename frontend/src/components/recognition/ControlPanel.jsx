import {
  Camera,
  CameraOff,
  Upload,
  ScanSearch,
  Languages,
  Volume2,
  Copy,
  Trash2,
} from "lucide-react";

const ControlPanel = ({
  startCamera,
  stopCamera,
  isCameraOn,
  openImagePicker,
  onPredict,
  onClear,
  onCopy,
  onTranslate,
  onSpeak,
}) => {
  return (
    <div className="w-full bg-slate-900 border border-slate-800 rounded-3xl p-6 sm:p-7 lg:p-8 shadow-xl">

      {/* ================= HEADER ================= */}

      <div className="mb-6">

        <h2 className="text-xl sm:text-2xl font-bold text-white">
          Controls
        </h2>

        <p className="text-sm text-slate-500 mt-1">
          Manage camera, image recognition and translation
        </p>

      </div>


      {/* ================= BUTTON GRID ================= */}

      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 lg:gap-5">


        {/* ================= START CAMERA ================= */}

        <button
          onClick={startCamera}
          disabled={isCameraOn}
          className={`
            group
            h-16
            w-full
            rounded-2xl
            flex
            items-center
            justify-center
            gap-3
            text-sm
            font-semibold
            text-white
            border
            transition-all
            duration-300
            shadow-lg

            ${
              isCameraOn
                ? `
                  bg-green-900/40
                  border-green-500/10
                  text-green-700
                  cursor-not-allowed
                `
                : `
                  bg-green-600
                  border-green-500
                  hover:bg-green-500
                  hover:-translate-y-0.5
                  hover:shadow-green-500/20
                `
            }
          `}
        >
          <Camera
            size={20}
            className="shrink-0"
          />

          <span>
            Start Camera
          </span>
        </button>


        {/* ================= STOP CAMERA ================= */}

        <button
          onClick={stopCamera}
          disabled={!isCameraOn}
          className={`
            group
            h-16
            w-full
            rounded-2xl
            flex
            items-center
            justify-center
            gap-3
            text-sm
            font-semibold
            text-white
            border
            transition-all
            duration-300
            shadow-lg

            ${
              !isCameraOn
                ? `
                  bg-red-900/40
                  border-red-500/10
                  text-red-700
                  cursor-not-allowed
                `
                : `
                  bg-red-600
                  border-red-500
                  hover:bg-red-500
                  hover:-translate-y-0.5
                  hover:shadow-red-500/20
                `
            }
          `}
        >
          <CameraOff
            size={20}
            className="shrink-0"
          />

          <span>
            Stop Camera
          </span>
        </button>


        {/* ================= UPLOAD IMAGE ================= */}

        <button
          onClick={openImagePicker}
          className="
            group
            h-16
            w-full
            rounded-2xl
            flex
            items-center
            justify-center
            gap-3
            text-sm
            font-semibold
            text-white
            bg-blue-600
            border
            border-blue-500
            transition-all
            duration-300
            shadow-lg
            hover:bg-blue-500
            hover:-translate-y-0.5
            hover:shadow-blue-500/20
          "
        >
          <Upload
            size={20}
            className="shrink-0"
          />

          <span>
            Upload Image
          </span>
        </button>


        {/* ================= PREDICT ================= */}

        <button
          onClick={onPredict}
          className="
            group
            h-16
            w-full
            rounded-2xl
            flex
            items-center
            justify-center
            gap-3
            text-sm
            font-semibold
            text-white
            bg-cyan-600
            border
            border-cyan-500
            transition-all
            duration-300
            shadow-lg
            hover:bg-cyan-500
            hover:-translate-y-0.5
            hover:shadow-cyan-500/20
          "
        >
          <ScanSearch
            size={20}
            className="shrink-0"
          />

          <span>
            Predict
          </span>
        </button>


        {/* ================= TRANSLATE ================= */}

        <button
          onClick={onTranslate}
          className="
            group
            h-16
            w-full
            rounded-2xl
            flex
            items-center
            justify-center
            gap-3
            text-sm
            font-semibold
            text-white
            bg-purple-600
            border
            border-purple-500
            transition-all
            duration-300
            shadow-lg
            hover:bg-purple-500
            hover:-translate-y-0.5
            hover:shadow-purple-500/20
          "
        >
          <Languages
            size={20}
            className="shrink-0"
          />

          <span>
            Translate
          </span>
        </button>


        {/* ================= SPEAK ================= */}

        <button
          onClick={onSpeak}
          className="
            group
            h-16
            w-full
            rounded-2xl
            flex
            items-center
            justify-center
            gap-3
            text-sm
            font-semibold
            text-white
            bg-orange-600
            border
            border-orange-500
            transition-all
            duration-300
            shadow-lg
            hover:bg-orange-500
            hover:-translate-y-0.5
            hover:shadow-orange-500/20
          "
        >
          <Volume2
            size={20}
            className="shrink-0"
          />

          <span>
            Speak
          </span>
        </button>


        {/* ================= COPY ================= */}

        <button
          onClick={onCopy}
          className="
            group
            h-16
            w-full
            rounded-2xl
            flex
            items-center
            justify-center
            gap-3
            text-sm
            font-semibold
            text-white
            bg-slate-700
            border
            border-slate-600
            transition-all
            duration-300
            shadow-lg
            hover:bg-slate-600
            hover:-translate-y-0.5
            hover:shadow-slate-500/10
          "
        >
          <Copy
            size={20}
            className="shrink-0"
          />

          <span>
            Copy
          </span>
        </button>


        {/* ================= CLEAR ================= */}

        <button
          onClick={onClear}
          className="
            group
            h-16
            w-full
            rounded-2xl
            flex
            items-center
            justify-center
            gap-3
            text-sm
            font-semibold
            text-white
            bg-pink-600
            border
            border-pink-500
            transition-all
            duration-300
            shadow-lg
            hover:bg-pink-500
            hover:-translate-y-0.5
            hover:shadow-pink-500/20
          "
        >
          <Trash2
            size={20}
            className="shrink-0"
          />

          <span>
            Clear
          </span>
        </button>

      </div>

    </div>
  );
};

export default ControlPanel;