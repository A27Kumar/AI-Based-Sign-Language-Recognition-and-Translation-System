import os
import json
import time
import joblib
import pandas as pd
import matplotlib.pyplot as plt

from sklearn.model_selection import train_test_split
from sklearn.ensemble import RandomForestClassifier
from sklearn.metrics import (
    accuracy_score,
    precision_score,
    recall_score,
    f1_score,
    classification_report,
    ConfusionMatrixDisplay
)

# =========================
# PATHS
# =========================

DATASET_FILE = "dataset/processed/landmarks_cleaned.csv"
OUTPUT_DIR = "evaluation_results_cleaned"

os.makedirs(OUTPUT_DIR, exist_ok=True)

# =========================
# LOAD DATASET
# =========================

df = pd.read_csv(DATASET_FILE)

X = df.drop(columns=["label"])
y = df["label"]

print("Total samples:", len(df))
print("Total classes:", y.nunique())
print("Feature columns:", X.shape[1])

# =========================
# TRAIN TEST SPLIT
# =========================

X_train, X_test, y_train, y_test = train_test_split(
    X,
    y,
    test_size=0.20,
    random_state=42,
    stratify=y
)

print("Training samples:", len(X_train))
print("Testing samples:", len(X_test))

# Check identical features across train and test
train_hashes = set(
    pd.util.hash_pandas_object(X_train, index=False)
)

test_hashes = set(
    pd.util.hash_pandas_object(X_test, index=False)
)

overlap = len(train_hashes.intersection(test_hashes))

print("Identical feature vectors across splits:", overlap)

# =========================
# MODEL CONFIGURATION
# =========================

model = RandomForestClassifier(
    n_estimators=300,
    random_state=42,
    n_jobs=-1,
    class_weight="balanced"
)

# =========================
# MODEL TRAINING
# =========================

start = time.perf_counter()

model.fit(X_train, y_train)

training_time = time.perf_counter() - start

# =========================
# MODEL PREDICTION
# =========================

start = time.perf_counter()

y_pred = model.predict(X_test)

prediction_time = time.perf_counter() - start

# =========================
# EVALUATION METRICS
# =========================

metrics = {
    "total_samples": len(df),
    "classes": int(y.nunique()),
    "training_samples": len(X_train),
    "testing_samples": len(X_test),
    "feature_columns": X.shape[1],
    "n_estimators": 300,
    "random_state": 42,
    "identical_feature_overlap": overlap,
    "training_accuracy": model.score(X_train, y_train),
    "test_accuracy": accuracy_score(y_test, y_pred),
    "macro_precision": precision_score(
        y_test, y_pred, average="macro", zero_division=0
    ),
    "macro_recall": recall_score(
        y_test, y_pred, average="macro", zero_division=0
    ),
    "macro_f1": f1_score(
        y_test, y_pred, average="macro", zero_division=0
    ),
    "weighted_precision": precision_score(
        y_test, y_pred, average="weighted", zero_division=0
    ),
    "weighted_recall": recall_score(
        y_test, y_pred, average="weighted", zero_division=0
    ),
    "weighted_f1": f1_score(
        y_test, y_pred, average="weighted", zero_division=0
    ),
    "training_time_seconds": training_time,
    "prediction_time_seconds": prediction_time,
    "average_prediction_time_ms":
        prediction_time * 1000 / len(X_test)
}

print("\n===== CLEANED MODEL RESULTS =====")

for key, value in metrics.items():
    print(f"{key}: {value}")

# =========================
# CLASSIFICATION REPORT
# =========================

report = classification_report(
    y_test,
    y_pred,
    zero_division=0
)

print("\nCLASSIFICATION REPORT")
print(report)

with open(
    f"{OUTPUT_DIR}/classification_report.txt",
    "w"
) as f:
    f.write(report)

report_dict = classification_report(
    y_test,
    y_pred,
    output_dict=True,
    zero_division=0
)

pd.DataFrame(report_dict).transpose().to_csv(
    f"{OUTPUT_DIR}/classification_report.csv"
)

# =========================
# SAVE METRICS
# =========================

with open(
    f"{OUTPUT_DIR}/metrics.json",
    "w"
) as f:
    json.dump(metrics, f, indent=4)

# =========================
# CONFUSION MATRIX
# =========================

fig, ax = plt.subplots(figsize=(18, 16))

ConfusionMatrixDisplay.from_predictions(
    y_test,
    y_pred,
    labels=model.classes_,
    xticks_rotation=90,
    cmap="Blues",
    ax=ax
)

plt.title("Confusion Matrix - Cleaned Dataset")
plt.tight_layout()

plt.savefig(
    f"{OUTPUT_DIR}/confusion_matrix.png",
    dpi=300
)

plt.close()

# =========================
# SAVE EXPERIMENTAL MODEL
# =========================

joblib.dump(
    model,
    f"{OUTPUT_DIR}/sign_model_cleaned.pkl"
)

# =========================
# SAVE TEST PREDICTIONS
# =========================

pd.DataFrame({
    "actual": y_test.to_numpy(),
    "predicted": y_pred
}).to_csv(
    f"{OUTPUT_DIR}/test_predictions.csv",
    index=False
)

print("\nEvaluation completed successfully.")
print("Results saved in:", OUTPUT_DIR)