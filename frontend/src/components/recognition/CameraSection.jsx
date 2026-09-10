import { Camera, ScanLine } from "lucide-react";
import { useEffect } from "react";

import "./CameraSection.css";

const CameraSection = ({
  videoRef,
  streamRef,
  isCameraOn,
  uploadedImage,
}) => {

  /* =========================================================
     CONNECT CAMERA STREAM TO VIDEO
  ========================================================== */

  useEffect(() => {

    if (
      isCameraOn &&
      videoRef.current &&
      streamRef.current
    ) {
      videoRef.current.srcObject =
        streamRef.current;
    }

  }, [isCameraOn, videoRef, streamRef]);


  return (
    <div className="camera-card">


      {/* =====================================================
          HEADER
      ====================================================== */}

      <div className="camera-card-header">

        <div className="camera-header-left">

          <div className="camera-header-icon">

            <Camera size={19} />

          </div>


          <div>

            <h2>
              Live Camera
            </h2>

            <p>
              Real-time Indian Sign Language detection
            </p>

          </div>

        </div>


        {/* ================= CAMERA STATUS ================= */}

        <div
          className={`camera-status ${
            isCameraOn
              ? "camera-status-online"
              : "camera-status-offline"
          }`}
        >

          <span
            className={`camera-status-dot ${
              isCameraOn
                ? "camera-dot-online"
                : "camera-dot-offline"
            }`}
          />

          <span>
            {isCameraOn
              ? "Online"
              : "Offline"}
          </span>

        </div>

      </div>


      {/* =====================================================
          CAMERA PREVIEW
      ====================================================== */}

      <div className="camera-preview">


        {/* ===================================================
            LIVE CAMERA
        ==================================================== */}

        {isCameraOn ? (

          <div className="camera-live-wrapper">

            <video
              ref={videoRef}
              autoPlay
              playsInline
              muted
              className="camera-video"
            />


            {/* ================= CAMERA OVERLAY ================= */}

            <div className="camera-overlay">

              {/* Top gradient */}

              <div className="camera-gradient-top" />


              {/* Bottom gradient */}

              <div className="camera-gradient-bottom" />


              {/* Scanning frame */}

              <div className="camera-scan-frame" />


              {/* Corner indicators */}

              <div className="scan-corner scan-corner-tl" />

              <div className="scan-corner scan-corner-tr" />

              <div className="scan-corner scan-corner-bl" />

              <div className="scan-corner scan-corner-br" />

            </div>


            {/* ================= LIVE BADGE ================= */}

            <div className="camera-live-badge">

              <span className="camera-live-dot" />

              <span>
                LIVE
              </span>

            </div>

          </div>


        ) : uploadedImage ? (

          /* =================================================
             UPLOADED IMAGE
          ================================================== */

          <div className="camera-upload-wrapper">

            <img
              src={uploadedImage.preview}
              alt="Uploaded Indian Sign Language"
              className="camera-upload-image"
            />


            <div className="camera-upload-badge">

              <ScanLine size={15} />

              <span>
                Uploaded Image
              </span>

            </div>

          </div>


        ) : (

          /* =================================================
             EMPTY CAMERA STATE
          ================================================== */

          <div className="camera-empty-state">

            <div className="camera-empty-icon">

              <Camera size={42} />

            </div>


            <h3>
              Camera Preview
            </h3>


            <p>
              Start your camera to detect Indian Sign Language
              gestures in real-time, or upload an image
              for recognition.
            </p>


            <div className="camera-waiting">

              <span />

              <span>
                Waiting for camera input
              </span>

            </div>

          </div>

        )}

      </div>


      {/* =====================================================
          FOOTER INFO
      ====================================================== */}

      <div className="camera-card-footer">

        <p>
          Camera input is processed for Indian Sign Language recognition.
        </p>


        <div className="camera-ready">

          <span />

          <span>
            Indian Sign Language Ready
          </span>

        </div>

      </div>

    </div>
  );
};

export default CameraSection;