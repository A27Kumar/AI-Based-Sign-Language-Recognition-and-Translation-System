import { Camera, ScanLine } from "lucide-react";
import { useEffect } from "react";

const CameraSection = ({
  videoRef,
  streamRef,
  isCameraOn,
  uploadedImage,
}) => {

  useEffect(() => {
    if (
      isCameraOn &&
      videoRef.current &&
      streamRef.current
    ) {
      videoRef.current.srcObject = streamRef.current;
    }
  }, [isCameraOn, videoRef, streamRef]);


  return (
    <div className="
      w-full
      h-full
      min-h-[500px]
      bg-slate-900
      border
      border-slate-800
      rounded-3xl
      overflow-hidden
      shadow-xl
    ">

      {/* =====================================================
          HEADER
      ====================================================== */}
      <div className="
        flex
        items-center
        justify-between
        px-6
        sm:px-7
        py-5
        border-b
        border-slate-800
      ">

        <div className="flex items-center gap-3">

          <div className="
            w-10
            h-10
            rounded-xl
            bg-cyan-500/10
            border
            border-cyan-400/10
            flex
            items-center
            justify-center
          ">
            <Camera
              size={19}
              className="text-cyan-400"
            />
          </div>


          <div>
            <h2 className="text-lg sm:text-xl font-bold text-white">
              Live Camera
            </h2>

            <p className="text-slate-500 text-xs sm:text-sm mt-1">
              Real-time gesture detection
            </p>
          </div>

        </div>


        {/* Status */}
        <div className={`
          flex
          items-center
          gap-2
          px-3
          py-2
          rounded-xl
          border
          text-xs
          font-semibold
          ${
            isCameraOn
              ? "bg-green-500/10 border-green-500/20 text-green-400"
              : "bg-red-500/10 border-red-500/20 text-red-400"
          }
        `}>

          <span className={`
            w-2
            h-2
            rounded-full
            ${
              isCameraOn
                ? "bg-green-400 animate-pulse"
                : "bg-red-400"
            }
          `} />

          {isCameraOn ? "Online" : "Offline"}

        </div>

      </div>


      {/* =====================================================
          CAMERA PREVIEW
      ====================================================== */}
      <div className="
        relative
        h-[430px]
        sm:h-[460px]
        lg:h-[500px]
        bg-slate-950
        overflow-hidden
      ">

        {/* =================================================
            LIVE CAMERA
        ================================================== */}
        {isCameraOn ? (

          <div className="relative w-full h-full">

            <video
              ref={videoRef}
              autoPlay
              playsInline
              muted
              className="
                w-full
                h-full
                object-cover
              "
            />

            {/* Camera overlay */}
            <div className="
              absolute
              inset-0
              pointer-events-none
            ">

              {/* Top gradient */}
              <div className="
                absolute
                top-0
                left-0
                right-0
                h-24
                bg-gradient-to-b
                from-black/40
                to-transparent
              " />

              {/* Bottom gradient */}
              <div className="
                absolute
                bottom-0
                left-0
                right-0
                h-24
                bg-gradient-to-t
                from-black/50
                to-transparent
              " />

              {/* Scanning frame */}
              <div className="
                absolute
                inset-8
                sm:inset-12
                border
                border-cyan-400/30
                rounded-2xl
              " />

              {/* Corner indicators */}
              <div className="
                absolute
                top-8
                left-8
                sm:top-12
                sm:left-12
                w-8
                h-8
                border-l-2
                border-t-2
                border-cyan-400
              " />

              <div className="
                absolute
                top-8
                right-8
                sm:top-12
                sm:right-12
                w-8
                h-8
                border-r-2
                border-t-2
                border-cyan-400
              " />

              <div className="
                absolute
                bottom-8
                left-8
                sm:bottom-12
                sm:left-12
                w-8
                h-8
                border-l-2
                border-b-2
                border-cyan-400
              " />

              <div className="
                absolute
                bottom-8
                right-8
                sm:bottom-12
                sm:right-12
                w-8
                h-8
                border-r-2
                border-b-2
                border-cyan-400
              " />

            </div>


            {/* Live indicator */}
            <div className="
              absolute
              top-5
              left-5
              flex
              items-center
              gap-2
              px-3
              py-2
              rounded-xl
              bg-black/50
              backdrop-blur-sm
              border
              border-white/10
            ">

              <span className="
                w-2
                h-2
                rounded-full
                bg-red-400
                animate-pulse
              " />

              <span className="text-white text-xs font-semibold">
                LIVE
              </span>

            </div>

          </div>


        ) : uploadedImage ? (

          /* =================================================
             UPLOADED IMAGE
          ================================================== */

          <div className="relative w-full h-full">

            <img
              src={uploadedImage.preview}
              alt="Uploaded sign"
              className="
                w-full
                h-full
                object-contain
                bg-slate-950
                p-4
              "
            />

            <div className="
              absolute
              top-5
              left-5
              flex
              items-center
              gap-2
              px-3
              py-2
              rounded-xl
              bg-slate-950/80
              backdrop-blur-sm
              border
              border-cyan-400/20
            ">

              <ScanLine
                size={15}
                className="text-cyan-400"
              />

              <span className="text-cyan-300 text-xs font-semibold">
                Uploaded Image
              </span>

            </div>

          </div>


        ) : (

          /* =================================================
             EMPTY CAMERA STATE
          ================================================== */

          <div className="
            w-full
            h-full
            flex
            flex-col
            items-center
            justify-center
            px-6
            text-center
          ">

            <div className="
              w-24
              h-24
              rounded-3xl
              bg-cyan-500/10
              border
              border-cyan-400/10
              flex
              items-center
              justify-center
              shadow-[0_0_40px_rgba(34,211,238,0.08)]
            ">

              <Camera
                size={42}
                className="text-cyan-400"
              />

            </div>


            <h3 className="
              text-2xl
              sm:text-3xl
              font-bold
              text-white
              mt-7
            ">
              Camera Preview
            </h3>


            <p className="
              text-slate-500
              text-sm
              sm:text-base
              mt-3
              max-w-md
              leading-6
            ">
              Start your camera to detect sign language
              gestures in real-time, or upload an image
              for recognition.
            </p>


            <div className="
              flex
              items-center
              gap-2
              mt-6
              px-4
              py-2.5
              rounded-xl
              bg-slate-800/70
              border
              border-slate-700
            ">

              <span className="w-2 h-2 rounded-full bg-cyan-400" />

              <span className="text-slate-400 text-xs sm:text-sm">
                Waiting for camera input
              </span>

            </div>

          </div>

        )}

      </div>


      {/* =====================================================
          FOOTER INFO
      ====================================================== */}
      <div className="
        px-6
        sm:px-7
        py-4
        border-t
        border-slate-800
        flex
        items-center
        justify-between
        gap-4
      ">

        <p className="text-slate-500 text-xs">
          Camera input is processed for sign recognition.
        </p>

        <div className="hidden sm:flex items-center gap-2">

          <span className="w-2 h-2 rounded-full bg-cyan-400" />

          <span className="text-slate-500 text-xs">
            AI Ready
          </span>

        </div>

      </div>

    </div>
  );
};

export default CameraSection;