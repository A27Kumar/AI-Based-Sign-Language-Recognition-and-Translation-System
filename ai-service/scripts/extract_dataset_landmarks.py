import os
import csv
import cv2
import mediapipe as mp

# =========================
# PATHS
# =========================

DATASET_DIR = "dataset/raw"
OUTPUT_FILE = "dataset/processed/landmarks.csv"

# =========================
# MEDIAPIPE SETUP
# =========================

mp_hands = mp.solutions.hands

hands = mp_hands.Hands(
    static_image_mode=True,
    max_num_hands=2,
    min_detection_confidence=0.5,
    min_tracking_confidence=0.5
)

# =========================
# FEATURE EXTRACTION
# =========================

def extract_hand_features(hand_landmarks):
    """
    Extract 21 hand landmarks.
    Each landmark has x, y, z.
    Total = 63 features.
    """

    landmarks = hand_landmarks.landmark

    # Wrist = landmark 0
    wrist_x = landmarks[0].x
    wrist_y = landmarks[0].y
    wrist_z = landmarks[0].z

    normalized = []

    # First normalize around wrist
    for landmark in landmarks:
        x = landmark.x - wrist_x
        y = landmark.y - wrist_y
        z = landmark.z - wrist_z

        normalized.append([x, y, z])

    # Find maximum distance from wrist
    max_distance = 0

    for x, y, z in normalized:
        distance = (x * x + y * y + z * z) ** 0.5

        if distance > max_distance:
            max_distance = distance

    # Avoid division by zero
    if max_distance == 0:
        max_distance = 1

    # Scale landmarks
    features = []

    for x, y, z in normalized:
        features.extend([
            x / max_distance,
            y / max_distance,
            z / max_distance
        ])

    return features


# =========================
# EMPTY HAND FEATURES
# =========================

def empty_hand_features():
    return [0.0] * 63


# =========================
# PROCESS DATASET
# =========================

def process_dataset():

    os.makedirs("dataset/processed", exist_ok=True)

    # CSV header
    header = ["label"]

    for hand in ["hand1", "hand2"]:
        for landmark in range(21):
            header.append(f"{hand}_x{landmark}")
            header.append(f"{hand}_y{landmark}")
            header.append(f"{hand}_z{landmark}")

    total_images = 0
    processed_images = 0
    failed_images = 0
    no_hand_images = 0

    # Open CSV
    with open(
        OUTPUT_FILE,
        mode="w",
        newline="",
        encoding="utf-8"
    ) as csv_file:

        writer = csv.writer(csv_file)

        writer.writerow(header)

        # Get class folders
        labels = sorted([
            folder
            for folder in os.listdir(DATASET_DIR)
            if os.path.isdir(os.path.join(DATASET_DIR, folder))
        ])

        print("=" * 60)
        print("ISL DATASET LANDMARK EXTRACTION")
        print("=" * 60)
        print(f"Classes found: {len(labels)}")
        print()

        for class_index, label in enumerate(labels, start=1):

            class_path = os.path.join(DATASET_DIR, label)

            print(
                f"[{class_index}/{len(labels)}] "
                f"Processing: {label}"
            )

            image_files = [
                file
                for file in os.listdir(class_path)
                if file.lower().endswith(
                    (".png", ".jpg", ".jpeg")
                )
            ]

            for image_file in image_files:

                total_images += 1

                image_path = os.path.join(
                    class_path,
                    image_file
                )

                image = cv2.imread(image_path)

                if image is None:
                    failed_images += 1
                    print(
                        f"  ❌ Could not read: {image_file}"
                    )
                    continue

                # Convert BGR → RGB
                rgb_image = cv2.cvtColor(
                    image,
                    cv2.COLOR_BGR2RGB
                )

                # MediaPipe
                results = hands.process(rgb_image)

                # Default: two empty hands
                hand1 = empty_hand_features()
                hand2 = empty_hand_features()

                if results.multi_hand_landmarks:

                    detected_hands = (
                        results.multi_hand_landmarks
                    )

                    # First hand
                    hand1 = extract_hand_features(
                        detected_hands[0]
                    )

                    # Second hand if available
                    if len(detected_hands) >= 2:
                        hand2 = extract_hand_features(
                            detected_hands[1]
                        )

                    processed_images += 1

                else:
                    no_hand_images += 1
                    print(
                        f"  ⚠️ No hand detected: {image_file}"
                    )

                # Combine both hands
                features = hand1 + hand2

                # Write row
                writer.writerow(
                    [label] + features
                )

            print(
                f"  Images: {len(image_files)}"
            )

        print()
        print("=" * 60)
        print("EXTRACTION COMPLETE")
        print("=" * 60)
        print(f"Total images     : {total_images}")
        print(f"Processed images : {processed_images}")
        print(f"No hand detected : {no_hand_images}")
        print(f"Failed images    : {failed_images}")
        print(f"Output file      : {OUTPUT_FILE}")
        print("=" * 60)


# =========================
# MAIN
# =========================

if __name__ == "__main__":

    try:
        process_dataset()

    finally:
        hands.close()
        