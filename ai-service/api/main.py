from fastapi import FastAPI, File, UploadFile, HTTPException
import cv2
import numpy as np
import mediapipe as mp
import joblib
import json
import os
import tempfile
from fastapi.middleware.cors import CORSMiddleware
import time
from threading import Lock


# ============================================================
# FASTAPI APP
# ============================================================

app = FastAPI(
    title="ISL Recognition API",
    description="Indian Sign Language Recognition AI Service",
    version="1.0.0"
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",
        "http://127.0.0.1:5173",
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


# ============================================================
# PATHS
# ============================================================

BASE_DIR = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))

MODEL_PATH = os.path.join(
    BASE_DIR,
    "models",
    "sign_model.pkl"
)

LABELS_PATH = os.path.join(
    BASE_DIR,
    "models",
    "labels.json"
)


# ============================================================
# LOAD MODEL
# ============================================================

try:
    model = joblib.load(MODEL_PATH)

    with open(LABELS_PATH, "r", encoding="utf-8") as f:
        labels = json.load(f)

    print("✅ Model loaded successfully")
    print(f"✅ Classes: {len(labels)}")

except Exception as e:
    model = None
    labels = []

    print("❌ Model loading failed")
    print(e)


# ============================================================
# RECOGNITION MONITORING METRICS
# ============================================================

metrics_lock = Lock()

recognition_metrics = {
    "total_requests": 0,
    "successful_predictions": 0,
    "no_hand_detected": 0,
    "failed_requests": 0,
    "total_response_time_ms": 0.0,
    "average_response_time_ms": 0.0,
}    


# ============================================================
# MEDIAPIPE
# ============================================================

mp_hands = mp.solutions.hands

hands = mp_hands.Hands(
    static_image_mode=True,
    max_num_hands=2,
    min_detection_confidence=0.5,
    min_tracking_confidence=0.5
)


# ============================================================
# LANDMARK EXTRACTION
# ============================================================

def extract_landmarks(image):
    """
    Extract 126 features:
    2 hands × 21 landmarks × 3 coordinates
    """

    rgb_image = cv2.cvtColor(
        image,
        cv2.COLOR_BGR2RGB
    )

    results = hands.process(rgb_image)

    if not results.multi_hand_landmarks:
        return None

    all_hands = []

    for hand_landmarks in results.multi_hand_landmarks:

        points = []

        for landmark in hand_landmarks.landmark:
            points.append([
                landmark.x,
                landmark.y,
                landmark.z
            ])

        points = np.array(points, dtype=np.float32)

        # ----------------------------------------------------
        # Normalize around wrist
        # ----------------------------------------------------

        wrist = points[0].copy()

        points = points - wrist

        # ----------------------------------------------------
        # Scale normalization
        # ----------------------------------------------------

        max_distance = np.max(
            np.linalg.norm(points, axis=1)
        )

        if max_distance > 0:
            points = points / max_distance

        all_hands.append(points.flatten())

    # ========================================================
    # TWO HANDS
    # ========================================================

    if len(all_hands) == 1:

        first_hand = all_hands[0]

        second_hand = np.zeros(
            63,
            dtype=np.float32
        )

        features = np.concatenate([
            first_hand,
            second_hand
        ])

    else:

        features = np.concatenate([
            all_hands[0],
            all_hands[1]
        ])

    return features.reshape(1, -1)


# ============================================================
# ROOT
# ============================================================

@app.get("/")
def root():

    return {
        "message": "ISL AI Service is running"
    }


# ============================================================
# HEALTH CHECK
# ============================================================

@app.get("/health")
def health():

    with metrics_lock:
        metrics = recognition_metrics.copy()

    return {
        "status": "ok" if model is not None else "degraded",
        "model_loaded": model is not None,
        "classes": len(labels),
        "recognition": {
            "total_requests": metrics["total_requests"],
            "successful_predictions": metrics["successful_predictions"],
            "no_hand_detected": metrics["no_hand_detected"],
            "failed_requests": metrics["failed_requests"],
            "average_response_time_ms": round(
                metrics["average_response_time_ms"], 2
            )
        }
    }


# ============================================================
# PREDICT API
# ============================================================

# ============================================================
# PREDICT API WITH MONITORING
# ============================================================

@app.post("/predict")
async def predict(file: UploadFile = File(...)):

    start_time = time.perf_counter()

    with metrics_lock:
        recognition_metrics["total_requests"] += 1

    request_result = "failed"

    try:
        if model is None:
            raise HTTPException(
                status_code=503,
                detail="Model is not loaded"
            )

        if not file.content_type or not file.content_type.startswith("image/"):
            raise HTTPException(
                status_code=400,
                detail="Please upload an image file"
            )

        image_bytes = await file.read()

        image_array = np.frombuffer(
            image_bytes,
            dtype=np.uint8
        )

        image = cv2.imdecode(
            image_array,
            cv2.IMREAD_COLOR
        )

        if image is None:
            raise HTTPException(
                status_code=400,
                detail="Invalid image"
            )

        features = extract_landmarks(image)

        if features is None:
            request_result = "no_hand"

            return {
                "success": False,
                "prediction": None,
                "confidence": 0.0,
                "message": "No hand detected"
            }

        prediction_index = model.predict(features)[0]

        confidence = 0.0

        if hasattr(model, "predict_proba"):
            probabilities = model.predict_proba(features)[0]
            confidence = float(np.max(probabilities))

        if isinstance(prediction_index, (int, np.integer)):
            prediction = labels[int(prediction_index)]
        else:
            prediction = str(prediction_index)

        request_result = "success"

        return {
            "success": True,
            "prediction": prediction,
            "confidence": round(confidence, 4),
            "message": "Prediction successful"
        }

    except HTTPException:
        raise

    except Exception as e:
        raise HTTPException(
            status_code=500,
            detail="Recognition processing failed"
        ) from e

    finally:
        elapsed_ms = (
            time.perf_counter() - start_time
        ) * 1000

        with metrics_lock:

            if request_result == "success":
                recognition_metrics["successful_predictions"] += 1

            elif request_result == "no_hand":
                recognition_metrics["no_hand_detected"] += 1

            else:
                recognition_metrics["failed_requests"] += 1

            recognition_metrics["total_response_time_ms"] += elapsed_ms

            total = recognition_metrics["total_requests"]

            recognition_metrics["average_response_time_ms"] = (
                recognition_metrics["total_response_time_ms"] / total
            )

    # --------------------------------------------------------
    # Check image
    # --------------------------------------------------------

    if not file.content_type.startswith("image/"):

        raise HTTPException(
            status_code=400,
            detail="Please upload an image file"
        )

    # --------------------------------------------------------
    # Read image bytes
    # --------------------------------------------------------

    image_bytes = await file.read()

    image_array = np.frombuffer(
        image_bytes,
        dtype=np.uint8
    )

    image = cv2.imdecode(
        image_array,
        cv2.IMREAD_COLOR
    )

    if image is None:

        raise HTTPException(
            status_code=400,
            detail="Invalid image"
        )

    # --------------------------------------------------------
    # Extract landmarks
    # --------------------------------------------------------

    features = extract_landmarks(image)

    if features is None:

        return {
            "success": False,
            "prediction": None,
            "confidence": 0.0,
            "message": "No hand detected"
        }

    # --------------------------------------------------------
    # Prediction
    # --------------------------------------------------------

    prediction_index = model.predict(features)[0]

    # --------------------------------------------------------
    # Confidence
    # --------------------------------------------------------

    confidence = 0.0

    if hasattr(model, "predict_proba"):

        probabilities = model.predict_proba(features)[0]

        confidence = float(
            np.max(probabilities)
        )

    # --------------------------------------------------------
    # Convert class index to label
    # --------------------------------------------------------

    if isinstance(prediction_index, (int, np.integer)):

        prediction = labels[int(prediction_index)]

    else:

        prediction = str(prediction_index)

    # --------------------------------------------------------
    # Response
    # --------------------------------------------------------

    return {
        "success": True,
        "prediction": prediction,
        "confidence": round(confidence, 4),
        "message": "Prediction successful"
    }