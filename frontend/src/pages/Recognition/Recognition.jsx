import { useEffect, useRef, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";

import ImageUpload from "../../components/recognition/ImageUpload";
import RecognitionHeader from "../../components/recognition/RecognitionHeader";
import CameraSection from "../../components/recognition/CameraSection";
import ResultPanel from "../../components/recognition/ResultPanel";
import ControlPanel from "../../components/recognition/ControlPanel";

const Recognition = () => {
  const location = useLocation();
  const navigate = useNavigate();

  const videoRef = useRef(null);
  const streamRef = useRef(null);
  const imageUploadRef = useRef(null);

  const [isCameraOn, setIsCameraOn] = useState(false);
  const [uploadedImage, setUploadedImage] = useState(null);

  const [prediction, setPrediction] = useState({
    text: "",
    confidence: "",
    translation: "",
    loading: false,
  });

  /* =========================================================
     OPEN UPLOAD FROM DASHBOARD
  ========================================================== */

  useEffect(() => {
    if (location.state?.openUpload) {
      setTimeout(() => {
        imageUploadRef.current?.openPicker();
      }, 100);
    }

    if (location.state) {
      navigate(location.pathname, {
        replace: true,
        state: null,
      });
    }
  }, [location, navigate]);

  /* =========================================================
     START CAMERA
  ========================================================== */

  const startCamera = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: true,
      });

      streamRef.current = stream;

      if (videoRef.current) {
        videoRef.current.srcObject = stream;
      }

      setIsCameraOn(true);
    } catch (error) {
      console.error(error);
      alert("Unable to access camera.");
    }
  };

  /* =========================================================
     STOP CAMERA
  ========================================================== */

  const stopCamera = () => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((track) => {
        track.stop();
      });

      streamRef.current = null;
    }

    if (videoRef.current) {
      videoRef.current.srcObject = null;
    }

    setIsCameraOn(false);
  };

  /* =========================================================
     PREDICT
  ========================================================== */

  const handlePredict = async () => {
    if (!uploadedImage && !isCameraOn) {
      alert("Please start camera or upload an image.");
      return;
    }

    setPrediction((prev) => ({
      ...prev,
      loading: true,
    }));

    // Temporary prediction
    setTimeout(() => {
      setPrediction({
        text: "Hello",
        confidence: "98%",
        translation: "",
        loading: false,
      });
    }, 1500);
  };

  /* =========================================================
     CLEAR EVERYTHING
  ========================================================== */

  const handleClear = () => {
    stopCamera();

    setUploadedImage(null);

    setPrediction({
      text: "",
      confidence: "",
      translation: "",
      loading: false,
    });
  };

  /* =========================================================
     COPY RESULT
  ========================================================== */

  const handleCopy = async () => {
    if (!prediction.text) {
      alert("Nothing to copy!");
      return;
    }

    try {
      await navigator.clipboard.writeText(prediction.text);

      alert("Copied successfully!");
    } catch (error) {
      console.error(error);
      alert("Copy failed!");
    }
  };

  /* =========================================================
     TRANSLATE
  ========================================================== */

  const handleTranslate = () => {
    if (!prediction.text) {
      alert("Please predict something first.");
      return;
    }

    setPrediction((prev) => ({
      ...prev,
      translation: "नमस्ते",
    }));
  };

  /* =========================================================
     SPEAK
  ========================================================== */

  const handleSpeak = () => {
    if (!prediction.text) {
      alert("Please predict something first.");
      return;
    }

    const speech = new SpeechSynthesisUtterance(
      prediction.text
    );

    speech.lang = "en-US";
    speech.rate = 1;
    speech.pitch = 1;
    speech.volume = 1;

    window.speechSynthesis.cancel();
    window.speechSynthesis.speak(speech);
  };

  /* =========================================================
     PAGE
  ========================================================== */

  return (
    <main
      className="
        min-h-screen
        w-full
        bg-slate-950
        text-white
        overflow-x-hidden
        overflow-y-auto
      "
    >

      <div
        className="
          w-full
          min-h-screen
          px-6
          sm:px-8
          lg:px-10
          xl:px-14
          2xl:px-20
          py-10
          sm:py-12
          lg:py-14
          pb-16
        "
      >

        {/* ================= HEADER ================= */}

        <section className="mb-12">
          <RecognitionHeader />
        </section>


        {/* ================= CAMERA + RESULT ================= */}

        <section
          className="
            w-full
            grid
            grid-cols-1
            xl:grid-cols-[minmax(0,1.35fr)_minmax(420px,0.85fr)]
            gap-8
            xl:gap-10
            items-stretch
          "
        >

          {/* ================= CAMERA ================= */}

          <div className="min-w-0 w-full">

            <CameraSection
              videoRef={videoRef}
              streamRef={streamRef}
              isCameraOn={isCameraOn}
              uploadedImage={uploadedImage}
            />

          </div>


          {/* ================= RESULT ================= */}

          <div className="min-w-0 w-full">

            <ResultPanel
              prediction={prediction}
            />

          </div>

        </section>

        {/* ================= IMAGE UPLOAD ================= */}

          <ImageUpload
            ref={imageUploadRef}
            onImageSelect={setUploadedImage}
          />


        {/* ================= SPACE BEFORE CONTROLS ================= */}

        <div className="h-12 sm:h-14 lg:h-16" />


        {/* ================= CONTROLS ================= */}

        <section className="w-full">

          <ControlPanel
            startCamera={startCamera}
            stopCamera={stopCamera}
            isCameraOn={isCameraOn}

            openImagePicker={() =>
              imageUploadRef.current?.openPicker()
            }

            clearImage={() =>
              setUploadedImage(null)
            }

            onPredict={handlePredict}
            onClear={handleClear}
            onCopy={handleCopy}
            onTranslate={handleTranslate}
            onSpeak={handleSpeak}
          />

        </section>


        {/* ================= BOTTOM SPACE ================= */}

        <div className="h-16 sm:h-20" />

      </div>

    </main>
  );
};

export default Recognition;