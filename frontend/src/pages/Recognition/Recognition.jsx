import { useEffect, useRef, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";

import ImageUpload from "../../components/recognition/ImageUpload";
import RecognitionHeader from "../../components/recognition/RecognitionHeader";
import CameraSection from "../../components/recognition/CameraSection";
import ResultPanel from "../../components/recognition/ResultPanel";
import ControlPanel from "../../components/recognition/ControlPanel";

import { predictSign } from "../../services/predictionService";
import {
  saveTranslation,
  updateTranslation,
} from "../../services/historyService";
import { translateSign } from "../../services/translationService";

import "./Recognition.css";

const Recognition = () => {
  const location = useLocation();
  const navigate = useNavigate();

  const videoRef = useRef(null);
  const streamRef = useRef(null);
  const imageUploadRef = useRef(null);

  /*
    Prevent multiple API requests at the same time.
  */
  const predictionRunningRef = useRef(false);

  /*
    Last prediction shown on screen.

    Same gesture:
    Hello → Hello → Hello

    Result will remain stable.

    New gesture:
    Hello → Thank You

    Result will update.
  */
  const lastDisplayedPredictionRef = useRef("");

  /*
    Used to avoid saving the same gesture
    repeatedly in history.
  */
  const lastSavedPredictionRef = useRef("");
  const lastSavedTranslationIdRef = useRef(null);

  /*
    Timer for automatic camera prediction.
  */
  const predictionTimerRef = useRef(null);

  const [isCameraOn, setIsCameraOn] = useState(false);

  const [uploadedImage, setUploadedImage] = useState(null);

  const [prediction, setPrediction] = useState({
    text: "",
    confidence: "",
    translation: "",
    loading: false,
  });

  const [targetLanguage, setTargetLanguage] =
  useState("Hindi");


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
      const stream =
        await navigator.mediaDevices.getUserMedia({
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

    /*
      Stop automatic prediction timer.
    */
    if (predictionTimerRef.current) {
      clearTimeout(
        predictionTimerRef.current
      );

      predictionTimerRef.current = null;
    }


    /*
      Stop camera tracks.
    */
    if (streamRef.current) {
      streamRef.current
        .getTracks()
        .forEach((track) => track.stop());

      streamRef.current = null;
    }


    /*
      Remove camera stream from video.
    */
    if (videoRef.current) {
      videoRef.current.srcObject = null;
    }


    predictionRunningRef.current = false;

    setIsCameraOn(false);


    /*
      Don't clear the existing prediction.
    */
    setPrediction((prev) => ({
      ...prev,
      loading: false,
    }));
  };


  /* =========================================================
     CAPTURE CAMERA FRAME
  ========================================================== */

  const captureCameraFrame = async () => {

    if (!videoRef.current) {
      return null;
    }

    const video = videoRef.current;


    /*
      Check whether camera frame is ready.
    */
    if (
      video.readyState < 2 ||
      !video.videoWidth ||
      !video.videoHeight
    ) {
      return null;
    }


    /*
      Create canvas.
    */
    const canvas =
      document.createElement("canvas");

    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;

    const context =
      canvas.getContext("2d");

    if (!context) {
      return null;
    }


    /*
      Draw current camera frame.
    */
    context.drawImage(
      video,
      0,
      0,
      canvas.width,
      canvas.height
    );


    /*
      Convert canvas to JPEG.
    */
    const blob =
      await new Promise((resolve) => {
        canvas.toBlob(
          resolve,
          "image/jpeg",
          0.85
        );
      });


    if (!blob) {
      return null;
    }


    /*
      Convert Blob to File.
    */
    return new File(
      [blob],
      "camera-frame.jpg",
      {
        type: "image/jpeg",
      }
    );
  };


  /* =========================================================
     SAVE RECOGNITION HISTORY

     Same gesture:
     Hello → Hello → Hello

     Only one history entry.

     New gesture:
     Hello → Thank You

     New history entry.
  ========================================================== */

  const savePredictionToHistory = async (
  recognizedText,
  confidencePercentage
) => {
  if (!recognizedText) {
    return;
  }

  /*
    Same prediction already saved.
  */
  if (
    lastSavedPredictionRef.current ===
    recognizedText
  ) {
    return;
  }

  try {
    const response = await saveTranslation({
      recognizedText,
      translatedText: recognizedText,
      language: "Original",
      confidence: confidencePercentage,
    });

    /*
      Store database ID so that
      Translate can update the same record.
    */
    const savedTranslation =
      response?.data;

    if (savedTranslation?.id) {
      lastSavedTranslationIdRef.current =
        savedTranslation.id;
    }

    lastSavedPredictionRef.current =
      recognizedText;

    console.log(
      "Translation history saved successfully."
    );

  } catch (historyError) {
    console.error(
      "History Save Error:",
      historyError
    );
  }
};

  /* =========================================================
     PROCESS ONE PREDICTION
  ========================================================== */

  const processPrediction = async (
    imageFile
  ) => {

    if (!imageFile) {
      return;
    }


    /*
      Prevent multiple simultaneous requests.
    */
    if (
      predictionRunningRef.current
    ) {
      return;
    }


    predictionRunningRef.current = true;


    /*
      If there is already a valid result,
      don't show Processing again.

      This prevents:

      Hello
      ↓
      Processing
      ↓
      Hello

      blinking.
    */
    const hasExistingResult =
      Boolean(
        lastDisplayedPredictionRef.current
      );


    if (!hasExistingResult) {

      setPrediction((prev) => ({
        ...prev,
        loading: true,
      }));
    }


    try {

      /*
        Send image/frame to AI service.
      */
      const data =
        await predictSign(imageFile);


      /*
        If backend didn't detect a valid sign,
        keep the previous result.
      */
      if (
        !data.success ||
        !data.prediction
      ) {

        predictionRunningRef.current =
          false;

        return;
      }


      const newPrediction =
        data.prediction;


      const confidencePercentage =
        data.confidence * 100;


      /*
        =====================================================
        SAME GESTURE CHECK
        =====================================================

        Hello → Hello → Hello

        No UI update.
      */
      if (
        lastDisplayedPredictionRef.current ===
        newPrediction
      ) {

        predictionRunningRef.current =
          false;

        return;
      }


      /*
        =====================================================
        NEW GESTURE DETECTED
        =====================================================
      */

      lastDisplayedPredictionRef.current =
        newPrediction;


      /*
        Update result only when prediction changes.
      */
      setPrediction({
        text: newPrediction,
        confidence:
          `${confidencePercentage.toFixed(2)}%`,
        translation: "",
        loading: false,
      });


      /*
        Save only new gesture.
      */
      await savePredictionToHistory(
        newPrediction,
        confidencePercentage
      );

    } catch (error) {

      console.error(
        "Prediction Error:",
        error
      );


      /*
        Keep existing valid result.
      */
      setPrediction((prev) => ({
        ...prev,
        loading: false,
      }));

    } finally {

      predictionRunningRef.current =
        false;
    }
  };


  /* =========================================================
     AUTOMATIC REAL-TIME CAMERA RECOGNITION

     Camera ON
        ↓
     Capture frame
        ↓
     FastAPI /predict
        ↓
     Prediction
        ↓
     Same gesture?
        ↓
     Yes → Keep result
     No  → Update result
        ↓
     Next frame
  ========================================================== */

  useEffect(() => {

    if (!isCameraOn) {
      return;
    }


    let cancelled = false;


    const runAutomaticPrediction =
      async () => {

        if (
          cancelled ||
          !isCameraOn
        ) {
          return;
        }


        /*
          Wait until previous request is finished.
        */
        if (
          !predictionRunningRef.current
        ) {

          const imageFile =
            await captureCameraFrame();


          if (
            imageFile &&
            !cancelled &&
            isCameraOn
          ) {

            await processPrediction(
              imageFile
            );
          }
        }


        /*
          Schedule next frame.
        */
        if (
          !cancelled &&
          isCameraOn
        ) {

          predictionTimerRef.current =
            setTimeout(
              runAutomaticPrediction,
              700
            );
        }
      };


    /*
      Give camera time to initialize.
    */
    predictionTimerRef.current =
      setTimeout(
        runAutomaticPrediction,
        1000
      );


    /*
      Cleanup.
    */
    return () => {

      cancelled = true;


      if (
        predictionTimerRef.current
      ) {

        clearTimeout(
          predictionTimerRef.current
        );

        predictionTimerRef.current =
          null;
      }
    };

  }, [isCameraOn]);


  /* =========================================================
     IMAGE UPLOAD

     Uploaded image automatically goes
     to prediction API.
  ========================================================== */

  const handleImageSelect =
    async (image) => {

      setUploadedImage(image);


      if (image?.file) {

        /*
          Reset prediction tracking
          for new uploaded image.
        */
        lastDisplayedPredictionRef.current =
          "";

        lastSavedPredictionRef.current =
          "";

        lastSavedTranslationIdRef.current =
          null;


        await processPrediction(
          image.file
        );
      }
    };


  /* =========================================================
     CLEAR EVERYTHING
  ========================================================== */

  const handleClear = () => {

    stopCamera();

    setUploadedImage(null);


    /*
      Reset prediction tracking.
    */
    lastDisplayedPredictionRef.current =
      "";

    lastSavedPredictionRef.current =
      "";

      lastSavedTranslationIdRef.current = null;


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

      alert(
        "Nothing to copy!"
      );

      return;
    }


    try {

      await navigator.clipboard.writeText(
        prediction.text
      );

      alert(
        "Copied successfully!"
      );

    } catch (error) {

      console.error(
        "Copy Error:",
        error
      );

      alert(
        "Copy failed!"
      );
    }
  };


  /* =========================================================
   TRANSLATE
========================================================== */

const handleTranslate = async () => {
  if (!prediction.text) {
    alert(
      "Please wait for a prediction first."
    );
    return;
  }

  let translatedText = prediction.text;

  /*
    Current translation service supports
    the existing Hindi dictionary.
  */
  if (targetLanguage === "Hindi") {
    translatedText =
      translateSign(prediction.text);
  }

  /*
    English → original recognized text.
  */
  if (targetLanguage === "English") {
    translatedText = prediction.text;
  }

  /*
    Update translation on screen.
  */
  setPrediction((prev) => ({
    ...prev,
    translation: translatedText,
  }));

  /*
    Get existing history record ID.
  */
  const translationId =
    lastSavedTranslationIdRef.current;

  if (!translationId) {
    console.warn(
      "Translation history ID not available."
    );
    return;
  }

  try {
    /*
      Update the SAME history record.
      No duplicate record is created.
    */
    await updateTranslation({
      id: translationId,
      translatedText,
      language: targetLanguage,
    });

    console.log(
      `Translation updated successfully: ${targetLanguage}`
    );

  } catch (error) {
    console.error(
      "Translation History Update Error:",
      error
    );
  }
};


/* =========================================================
   SPEAK
========================================================== */

const handleSpeak = () => {
  if (!prediction.text) {
    alert(
      "Please wait for a prediction first."
    );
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

  window.speechSynthesis.speak(
    speech
  );
 };


  /* =========================================================
     FEEDBACK

     Give Feedback click:
     1. Stop camera
     2. Stop automatic recognition
     3. Open Feedback page
     4. Pass current prediction + confidence
  ========================================================== */

  const handleFeedback = () => {

    if (!prediction.text) {
      return;
    }


    /*
      Stop camera and automatic
      prediction before navigation.
    */
    stopCamera();


    /*
      Open Feedback page.
    */
    navigate("/feedback", {
      state: {
        recognizedText: prediction.text,
        confidence: prediction.confidence,
      },
    });
  };


  /* =========================================================
     PAGE
  ========================================================== */

  return (
    <main className="recognition-page">

      <div className="recognition-container">


        {/* =================================================
            HEADER
        ================================================== */}

        <section className="recognition-header-wrapper">

          <RecognitionHeader />

        </section>


        {/* =================================================
            CAMERA + RESULT
        ================================================== */}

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
                onFeedback={handleFeedback}
                targetLanguage={targetLanguage}
                onLanguageChange={setTargetLanguage}
                />

          </div>

        </section>


        {/* =================================================
            IMAGE UPLOAD
        ================================================== */}

        <ImageUpload
          ref={imageUploadRef}
          onImageSelect={
            handleImageSelect
          }
        />


        {/* =================================================
            CONTROLS
        ================================================== */}

        <section className="recognition-controls-wrapper">

          <ControlPanel
            startCamera={startCamera}
            stopCamera={stopCamera}
            isCameraOn={isCameraOn}

            openImagePicker={() =>
              imageUploadRef.current?.openPicker()
            }

            onClear={handleClear}
            onCopy={handleCopy}
            onTranslate={handleTranslate}
            onSpeak={handleSpeak}
          />

        </section>


        {/* =================================================
            BOTTOM SPACE
        ================================================== */}

        <div className="recognition-bottom-space" />

      </div>

    </main>
  );
};

export default Recognition;