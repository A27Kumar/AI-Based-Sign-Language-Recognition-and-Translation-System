import { useEffect, useRef, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";

import ImageUpload from "../../components/recognition/ImageUpload";
import RecognitionHeader from "../../components/recognition/RecognitionHeader";
import CameraSection from "../../components/recognition/CameraSection";
import ResultPanel from "../../components/recognition/ResultPanel";
import ControlPanel from "../../components/recognition/ControlPanel";

import { predictSign } from "../../services/predictionService";
import { saveTranslation } from "../../services/historyService";

import "./Recognition.css";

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
     OPEN IMAGE UPLOAD FROM DASHBOARD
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
      console.error("Camera Error:", error);

      alert(
        "Unable to access camera. Please allow camera permission."
      );
    }
  };


  /* =========================================================
     STOP CAMERA
  ========================================================== */

  const stopCamera = () => {
    if (streamRef.current) {

      streamRef.current
        .getTracks()
        .forEach((track) => track.stop());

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

  try {
    let imageFile;

    // ===============================
    // UPLOADED IMAGE
    // ===============================
    if (uploadedImage) {
      imageFile = uploadedImage.file;
    }

    // ===============================
    // CAMERA FRAME
    // ===============================
    else if (isCameraOn && videoRef.current) {
      const video = videoRef.current;

      if (video.readyState < 2) {
        alert("Camera is not ready yet.");
        setPrediction((prev) => ({
          ...prev,
          loading: false,
        }));
        return;
      }

      const canvas = document.createElement("canvas");

      canvas.width = video.videoWidth;
      canvas.height = video.videoHeight;

      const context = canvas.getContext("2d");

      context.drawImage(
        video,
        0,
        0,
        canvas.width,
        canvas.height
      );

      const blob = await new Promise((resolve) => {
        canvas.toBlob(
          resolve,
          "image/jpeg",
          0.9
        );
      });

      if (!blob) {
        throw new Error("Failed to capture camera frame.");
      }

      imageFile = new File(
        [blob],
        "camera-frame.jpg",
        {
          type: "image/jpeg",
        }
      );
    }

    // ===============================
    // SEND TO AI SERVICE
    // ===============================

    const data = await predictSign(imageFile);

    if (!data.success) {
      setPrediction({
        text: "",
        confidence: "",
        translation: "",
        loading: false,
      });

      alert(data.message || "No hand detected.");
      return;
    }

  const confidencePercentage = data.confidence * 100;

setPrediction({
  text: data.prediction,
  confidence: `${confidencePercentage.toFixed(2)}%`,
  translation: "",
  loading: false,
});

try {
  await saveTranslation({
    recognizedText: data.prediction,
    translatedText: data.prediction,
    language: "ISL",
    confidence: confidencePercentage,
  });

  console.log("Translation history saved successfully.");
} catch (historyError) {
  console.error(
    "History Save Error:",
    historyError
  );
}

  } catch (error) {
    console.error("Prediction Error:", error);

    setPrediction({
      text: "",
      confidence: "",
      translation: "",
      loading: false,
    });

    alert(
      "Unable to connect to AI service. Please make sure the AI service is running."
    );
  }
};


    // ========================================================
    // BACKEND API:
    //
    // Replace this temporary prediction with the actual
    // backend API call when the ML/FastAPI endpoint is ready.
    //
    // Example:
    //
    // const response = await fetch(
    //   "YOUR_BACKEND_RECOGNITION_API_URL",
    //   {
    //     method: "POST",
    //     body: formData,
    //   }
    // );
    //
    // Expected response:
    //
    // {
    //   text: "Hello",
    //   confidence: "98%",
    //   translation: "नमस्ते"
    // }
    //
    // ========================================================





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

      await navigator.clipboard.writeText(
        prediction.text
      );

      alert("Copied successfully!");

    } catch (error) {

      console.error("Copy Error:", error);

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


    // ========================================================
    // BACKEND API:
    //
    // Later this can call the translation API.
    //
    // Example:
    // POST /api/translate
    //
    // Send:
    // {
    //   text: prediction.text
    // }
    //
    // ========================================================


    
  };


  /* =========================================================
     SPEAK
  ========================================================== */

  const handleSpeak = () => {

    if (!prediction.text) {
      alert("Please predict something first.");
      return;
    }

    const speech =
      new SpeechSynthesisUtterance(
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
    <main className="recognition-page">

      <div className="recognition-container">


        {/* =====================================================
            HEADER
        ====================================================== */}

        <section className="recognition-header-wrapper">
          <RecognitionHeader />
        </section>


        {/* =====================================================
            CAMERA + RESULT
        ====================================================== */}

        <section className="recognition-workspace">


          {/* ================= CAMERA ================= */}

          <div className="recognition-camera">

            <CameraSection
              videoRef={videoRef}
              streamRef={streamRef}
              isCameraOn={isCameraOn}
              uploadedImage={uploadedImage}
            />

          </div>


          {/* ================= RESULT ================= */}

          <div className="recognition-result">

            <ResultPanel
              prediction={prediction}
            />

          </div>

        </section>


        {/* =====================================================
            IMAGE UPLOAD
        ====================================================== */}

        <ImageUpload
          ref={imageUploadRef}
          onImageSelect={setUploadedImage}
        />


        {/* =====================================================
            CONTROLS
        ====================================================== */}

        <section className="recognition-controls-wrapper">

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


        {/* =====================================================
            BOTTOM SPACE
        ====================================================== */}

        <div className="recognition-bottom-space" />

      </div>

    </main>
  );
};

export default Recognition;