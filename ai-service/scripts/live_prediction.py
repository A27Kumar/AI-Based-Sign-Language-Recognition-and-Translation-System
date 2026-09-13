import cv2
import json
import joblib
import mediapipe as mp
import numpy as np
import pyttsx3
import threading

from collections import deque, Counter
from time import time


# ============================================================
# PATHS
# ============================================================

MODEL_FILE = "models/sign_model.pkl"
LABEL_FILE = "models/labels.json"


# ============================================================
# SETTINGS
# ============================================================

# Prediction smoothing
HISTORY_SIZE = 7

# Word must remain stable for 1 second
STABLE_TIME = 1.0

# Repeat same word every 2 seconds
VOICE_REPEAT_INTERVAL = 2.0


# ============================================================
# LOAD MODEL
# ============================================================

print("=" * 60)
print("ISL LIVE SIGN LANGUAGE RECOGNITION")
print("=" * 60)

print("\nLoading model...")

model = joblib.load(MODEL_FILE)

with open(LABEL_FILE, "r", encoding="utf-8") as f:
    labels = json.load(f)

print("Model loaded successfully.")
print(f"Classes: {len(labels)}")


# ============================================================
# MEDIAPIPE
# ============================================================

mp_hands = mp.solutions.hands
mp_draw = mp.solutions.drawing_utils

hands = mp_hands.Hands(
    static_image_mode=False,
    max_num_hands=2,
    min_detection_confidence=0.5,
    min_tracking_confidence=0.5
)


# ============================================================
# TEXT TO SPEECH
# ============================================================

def speak(text):
    """
    Convert the predicted word into speech.

    Confidence is NOT used here.
    Whatever word is passed to this function will be spoken.
    """

    def speech_thread():

        try:

            # Initialize Windows SAPI5
            engine = pyttsx3.init("sapi5")

            # Voice speed
            engine.setProperty("rate", 150)

            # Voice volume
            engine.setProperty("volume", 1.0)

            print(f"🔊 Speaking: {text}")

            # Speak predicted word
            engine.say(str(text))

            engine.runAndWait()

            engine.stop()

        except Exception as e:

            print(f"❌ Voice error: {e}")


    # Run speech separately so camera does not freeze
    thread = threading.Thread(
        target=speech_thread,
        daemon=True
    )

    thread.start()


print("🔊 Voice module ready.")


# ============================================================
# FEATURE EXTRACTION
# SAME LOGIC USED DURING TRAINING
# ============================================================

def extract_hand_features(hand_landmarks):

    landmarks = hand_landmarks.landmark


    # --------------------------------------------------------
    # Wrist
    # --------------------------------------------------------

    wrist_x = landmarks[0].x
    wrist_y = landmarks[0].y
    wrist_z = landmarks[0].z

    normalized = []


    # --------------------------------------------------------
    # Normalize relative to wrist
    # --------------------------------------------------------

    for landmark in landmarks:

        x = landmark.x - wrist_x
        y = landmark.y - wrist_y
        z = landmark.z - wrist_z

        normalized.append([
            x,
            y,
            z
        ])


    # --------------------------------------------------------
    # Find maximum distance
    # --------------------------------------------------------

    max_distance = 0.0

    for x, y, z in normalized:

        distance = (
            x * x +
            y * y +
            z * z
        ) ** 0.5

        if distance > max_distance:
            max_distance = distance


    if max_distance == 0:

        max_distance = 1.0


    # --------------------------------------------------------
    # Create normalized features
    # --------------------------------------------------------

    features = []

    for x, y, z in normalized:

        features.extend([
            x / max_distance,
            y / max_distance,
            z / max_distance
        ])


    return features


# ============================================================
# EMPTY HAND FEATURES
# ============================================================

def empty_hand_features():

    return [0.0] * 63


# ============================================================
# CAMERA
# ============================================================

cap = cv2.VideoCapture(0)


if not cap.isOpened():

    print("❌ Camera could not be opened.")

    hands.close()
    cv2.destroyAllWindows()

    raise SystemExit


print("\n✅ Camera started.")
print("Show an ISL sign.")
print("Press Q or ESC to quit.")


# ============================================================
# PREDICTION HISTORY
# ============================================================

prediction_history = deque(
    maxlen=HISTORY_SIZE
)


# ============================================================
# VOICE STATE
# ============================================================

# Currently stable predicted word
current_sign = None

# Time when current word started being stable
sign_start_time = None

# Last time this word was spoken
last_spoken_time = 0.0


# ============================================================
# MAIN LOOP
# ============================================================

while True:


    # ========================================================
    # READ CAMERA FRAME
    # ========================================================

    success, frame = cap.read()


    if not success:

        print("❌ Could not read camera frame.")

        break


    # ========================================================
    # MIRROR CAMERA
    # ========================================================

    frame = cv2.flip(
        frame,
        1
    )


    # ========================================================
    # BGR → RGB
    # ========================================================

    rgb = cv2.cvtColor(
        frame,
        cv2.COLOR_BGR2RGB
    )


    # ========================================================
    # MEDIAPIPE
    # ========================================================

    results = hands.process(rgb)


    # ========================================================
    # DEFAULT DISPLAY
    # ========================================================

    prediction_text = "No hand detected"

    confidence_text = ""

    current_time = time()


    # ========================================================
    # HAND DETECTED
    # ========================================================

    if results.multi_hand_landmarks:

        detected_hands = results.multi_hand_landmarks


        # ====================================================
        # DEFAULT TWO-HAND FEATURES
        # ====================================================

        hand1 = empty_hand_features()

        hand2 = empty_hand_features()


        # ====================================================
        # FIRST HAND
        # ====================================================

        hand1 = extract_hand_features(
            detected_hands[0]
        )


        # ====================================================
        # SECOND HAND
        # ====================================================

        if len(detected_hands) >= 2:

            hand2 = extract_hand_features(
                detected_hands[1]
            )


        # ====================================================
        # COMBINE FEATURES
        # ====================================================

        features = hand1 + hand2


        X = np.array(
            features,
            dtype=np.float32
        ).reshape(
            1,
            -1
        )


        # ====================================================
        # MODEL PREDICTION
        # ====================================================

        prediction = model.predict(X)[0]


        # ====================================================
        # MODEL CONFIDENCE
        # ====================================================

        probabilities = model.predict_proba(X)[0]

        confidence = float(
            np.max(probabilities)
        )


        # ====================================================
        # PREDICTION SMOOTHING
        # ====================================================

        prediction_history.append(
            prediction
        )


        stable_prediction = Counter(
            prediction_history
        ).most_common(1)[0][0]


        # ====================================================
        # DISPLAY PREDICTION
        # ====================================================

        prediction_text = stable_prediction


        # Confidence is ONLY displayed.
        # It does NOT control voice.

        confidence_text = (
            f"Confidence: "
            f"{confidence * 100:.1f}%"
        )


        # ====================================================
        # VOICE LOGIC
        # IMPORTANT:
        # VOICE DOES NOT DEPEND ON CONFIDENCE
        # ====================================================


        # ----------------------------------------------------
        # NEW PREDICTED WORD
        # ----------------------------------------------------

        if stable_prediction != current_sign:

            print(
                f"\n🔄 Word changed: "
                f"{current_sign} → "
                f"{stable_prediction}"
            )


            # Store new predicted word
            current_sign = stable_prediction


            # Start stability timer
            sign_start_time = current_time


            # Reset voice timer
            last_spoken_time = 0.0


        # ----------------------------------------------------
        # SAME PREDICTED WORD
        # ----------------------------------------------------

        else:

            if sign_start_time is not None:

                stable_duration = (
                    current_time -
                    sign_start_time
                )


                # =================================================
                # FIRST SPEECH
                # After word is stable for 1 second
                # =================================================

                if (
                    stable_duration >= STABLE_TIME
                    and
                    last_spoken_time == 0.0
                ):

                    speak(
                        current_sign
                    )


                    print(
                        f"🗣️ First speech: "
                        f"{current_sign}"
                    )


                    last_spoken_time = current_time


                # =================================================
                # REPEAT SPEECH
                # Every 2 seconds
                # =================================================

                elif (
                    last_spoken_time > 0
                    and
                    (
                        current_time -
                        last_spoken_time
                    ) >= VOICE_REPEAT_INTERVAL
                ):

                    speak(
                        current_sign
                    )


                    print(
                        f"🔁 Repeat speech: "
                        f"{current_sign}"
                    )


                    last_spoken_time = current_time


        # ====================================================
        # DRAW HAND LANDMARKS
        # ====================================================

        for hand_landmarks in detected_hands:

            mp_draw.draw_landmarks(
                frame,
                hand_landmarks,
                mp_hands.HAND_CONNECTIONS
            )


    # ========================================================
    # NO HAND DETECTED
    # ========================================================

    else:

        prediction_text = "No hand detected"

        confidence_text = ""


        # ----------------------------------------------------
        # Clear prediction history
        # ----------------------------------------------------

        prediction_history.clear()


        # ----------------------------------------------------
        # Reset voice state
        # ----------------------------------------------------

        current_sign = None

        sign_start_time = None

        last_spoken_time = 0.0


    # ========================================================
    # DISPLAY BOX
    # ========================================================

    cv2.rectangle(
        frame,
        (10, 10),
        (560, 140),
        (0, 0, 0),
        -1
    )


    # ========================================================
    # DISPLAY SIGN
    # ========================================================

    cv2.putText(
        frame,
        f"Sign: {prediction_text}",
        (25, 50),
        cv2.FONT_HERSHEY_SIMPLEX,
        0.9,
        (255, 255, 255),
        2
    )


    # ========================================================
    # DISPLAY CONFIDENCE
    # ========================================================

    cv2.putText(
        frame,
        confidence_text,
        (25, 82),
        cv2.FONT_HERSHEY_SIMPLEX,
        0.65,
        (255, 255, 255),
        2
    )


    # ========================================================
    # DISPLAY VOICE STATUS
    # ========================================================

    cv2.putText(
        frame,
        "Voice: ON | Repeat: 2 sec",
        (25, 112),
        cv2.FONT_HERSHEY_SIMPLEX,
        0.55,
        (255, 255, 255),
        2
    )


    # ========================================================
    # SHOW CAMERA
    # ========================================================

    cv2.imshow(
        "ISL Live Recognition",
        frame
    )


    # ========================================================
    # EXIT
    # ========================================================

    key = cv2.waitKey(1) & 0xFF


    if key == ord("q") or key == 27:

        break


# ============================================================
# CLEANUP
# ============================================================

cap.release()

cv2.destroyAllWindows()

hands.close()

print("\nProgram closed.")