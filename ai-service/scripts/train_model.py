import os
import json
import joblib
import pandas as pd

from sklearn.model_selection import train_test_split
from sklearn.ensemble import RandomForestClassifier
from sklearn.metrics import accuracy_score, classification_report


# =========================
# PATHS
# =========================

DATASET_FILE = "dataset/processed/landmarks.csv"
MODEL_DIR = "models"

MODEL_FILE = os.path.join(MODEL_DIR, "sign_model.pkl")
LABEL_FILE = os.path.join(MODEL_DIR, "labels.json")


# =========================
# LOAD DATASET
# =========================

print("=" * 60)
print("ISL SIGN LANGUAGE MODEL TRAINING")
print("=" * 60)

print("\nLoading dataset...")

df = pd.read_csv(DATASET_FILE)

print(f"Dataset shape: {df.shape}")

# Remove rows where label is missing
df = df.dropna(subset=["label"])

# Features and labels
X = df.drop(columns=["label"])
y = df["label"]


# =========================
# CLASS INFORMATION
# =========================

classes = sorted(y.unique())

print(f"Number of classes: {len(classes)}")
print("Classes:")

for i, label in enumerate(classes):
    print(f"{i:2d}. {label}")


# =========================
# TRAIN / TEST SPLIT
# =========================

print("\nSplitting dataset...")

X_train, X_test, y_train, y_test = train_test_split(
    X,
    y,
    test_size=0.20,
    random_state=42,
    stratify=y
)

print(f"Training samples: {len(X_train)}")
print(f"Testing samples : {len(X_test)}")


# =========================
# RANDOM FOREST
# =========================

print("\nTraining Random Forest...")

model = RandomForestClassifier(
    n_estimators=300,
    random_state=42,
    n_jobs=-1,
    class_weight="balanced"
)

model.fit(X_train, y_train)


# =========================
# PREDICTION
# =========================

print("\nEvaluating model...")

y_pred = model.predict(X_test)

accuracy = accuracy_score(y_test, y_pred)

print("\n" + "=" * 60)
print(f"TEST ACCURACY: {accuracy * 100:.2f}%")
print("=" * 60)


# =========================
# CLASSIFICATION REPORT
# =========================

print("\nClassification Report:\n")

print(
    classification_report(
        y_test,
        y_pred,
        zero_division=0
    )
)


# =========================
# SAVE MODEL
# =========================

os.makedirs(MODEL_DIR, exist_ok=True)

joblib.dump(model, MODEL_FILE)

print(f"\n✅ Model saved:")
print(MODEL_FILE)


# =========================
# SAVE LABELS
# =========================

with open(
    LABEL_FILE,
    "w",
    encoding="utf-8"
) as f:

    json.dump(
        classes,
        f,
        ensure_ascii=False,
        indent=2
    )

print(f"✅ Labels saved:")
print(LABEL_FILE)


# =========================
# FINAL
# =========================

print("\n" + "=" * 60)
print("TRAINING COMPLETE")
print("=" * 60)