import json
import time
from pathlib import Path

import joblib
import matplotlib.pyplot as plt
import numpy as np
import pandas as pd
from sklearn.ensemble import RandomForestClassifier
from sklearn.metrics import (
    accuracy_score,
    classification_report,
    confusion_matrix,
    ConfusionMatrixDisplay,
)
from sklearn.model_selection import train_test_split

# Run this script from the ai-service folder.
DATASET_FILE = Path("dataset/processed/landmarks.csv")
OUTPUT_DIR = Path("evaluation_results")
LABEL_COLUMN = "label"

N_ESTIMATORS = 300
TEST_SIZE = 0.20
RANDOM_STATE = 42


def main():
    print("=" * 65)
    print("ISL RANDOM FOREST EVALUATION")
    print("=" * 65)

    if not DATASET_FILE.exists():
        raise FileNotFoundError(
            f"Dataset not found: {DATASET_FILE.resolve()}\n"
            "Run this script from your ai-service folder and verify the CSV path."
        )

    df = pd.read_csv(DATASET_FILE)
    print(f"\nDataset shape: {df.shape}")
    print(f"Columns: {list(df.columns)}")

    if LABEL_COLUMN not in df.columns:
        raise ValueError(
            f"Expected label column '{LABEL_COLUMN}' was not found. "
            "Check the printed columns and update LABEL_COLUMN in this script."
        )

    df = df.dropna(subset=[LABEL_COLUMN]).copy()
    X = df.drop(columns=[LABEL_COLUMN])
    y = df[LABEL_COLUMN].astype(str)

    # Ensure feature columns are numeric; fail clearly if unexpected columns exist.
    X = X.apply(pd.to_numeric, errors="coerce")
    valid_rows = X.notna().all(axis=1)
    dropped = int((~valid_rows).sum())
    if dropped:
        print(f"Dropping {dropped} rows with missing/non-numeric feature values.")
    X = X.loc[valid_rows]
    y = y.loc[valid_rows]

    class_counts = y.value_counts()
    if len(class_counts) < 2:
        raise ValueError("At least two classes are required for classification.")
    if (class_counts < 2).any():
        too_small = class_counts[class_counts < 2].to_dict()
        raise ValueError(
            "Stratified train/test split needs at least 2 samples per class. "
            f"Classes with too few samples: {too_small}"
        )

    classes = sorted(y.unique())
    print(f"\nNumber of classes: {len(classes)}")
    print(f"Usable samples: {len(y)}")
    print(f"Smallest class count: {class_counts.min()}")
    print(f"Largest class count: {class_counts.max()}")

    X_train, X_test, y_train, y_test = train_test_split(
        X,
        y,
        test_size=TEST_SIZE,
        random_state=RANDOM_STATE,
        stratify=y,
    )
    print(f"Training samples: {len(X_train)}")
    print(f"Testing samples : {len(X_test)}")

    # Match the main training script's Random Forest configuration.
    model = RandomForestClassifier(
        n_estimators=N_ESTIMATORS,
        random_state=RANDOM_STATE,
        n_jobs=-1,
        class_weight="balanced",
    )

    print("\nTraining evaluation model...")
    train_start = time.perf_counter()
    model.fit(X_train, y_train)
    training_seconds = time.perf_counter() - train_start

    print("Predicting test set...")
    pred_start = time.perf_counter()
    y_pred = model.predict(X_test)
    prediction_seconds = time.perf_counter() - pred_start

    accuracy = accuracy_score(y_test, y_pred)
    report_dict = classification_report(
        y_test, y_pred, labels=classes, output_dict=True, zero_division=0
    )
    report_text = classification_report(
        y_test, y_pred, labels=classes, zero_division=0
    )

    OUTPUT_DIR.mkdir(parents=True, exist_ok=True)

    print("\n" + "=" * 65)
    print(f"TEST ACCURACY: {accuracy * 100:.2f}%")
    print(f"Training time: {training_seconds:.2f} seconds")
    print(f"Test prediction time: {prediction_seconds:.4f} seconds")
    print(f"Average prediction time/sample: {prediction_seconds / len(X_test) * 1000:.4f} ms")
    print("\nClassification report:\n")
    print(report_text)

    # 1. Confusion matrix
    cm = confusion_matrix(y_test, y_pred, labels=classes)
    fig_size = max(10, min(22, len(classes) * 0.45))
    fig, ax = plt.subplots(figsize=(fig_size, fig_size))
    disp = ConfusionMatrixDisplay(confusion_matrix=cm, display_labels=classes)
    disp.plot(ax=ax, xticks_rotation=90, cmap="Blues", colorbar=False, values_format="d")
    ax.set_title("ISL Random Forest — Confusion Matrix")
    fig.tight_layout()
    fig.savefig(OUTPUT_DIR / "confusion_matrix.png", dpi=200, bbox_inches="tight")
    plt.close(fig)

    # 2. Per-class precision, recall and F1 score
    per_class = pd.DataFrame(report_dict).T
    per_class = per_class.loc[
        [c for c in classes if c in per_class.index],
        ["precision", "recall", "f1-score", "support"],
    ]
    per_class.to_csv(OUTPUT_DIR / "per_class_metrics.csv", index_label="class")
    ax = per_class[["precision", "recall", "f1-score"]].plot(
        kind="bar", figsize=(max(12, len(classes) * 0.42), 6), ylim=(0, 1)
    )
    ax.set_title("Precision, Recall and F1-Score by Sign Class")
    ax.set_xlabel("Sign class")
    ax.set_ylabel("Score")
    ax.tick_params(axis="x", labelrotation=90)
    ax.grid(axis="y", alpha=0.25)
    plt.tight_layout()
    plt.savefig(OUTPUT_DIR / "per_class_metrics.png", dpi=200, bbox_inches="tight")
    plt.close()

    # 3. Overall train vs test accuracy (diagnostic, not a learning curve)
    train_accuracy = accuracy_score(y_train, model.predict(X_train))
    fig, ax = plt.subplots(figsize=(7, 5))
    bars = ax.bar(["Training", "Test"], [train_accuracy, accuracy])
    ax.set_ylim(0, 1)
    ax.set_ylabel("Accuracy")
    ax.set_title("Random Forest: Training vs Test Accuracy")
    ax.bar_label(bars, fmt="%.3f")
    ax.grid(axis="y", alpha=0.25)
    fig.tight_layout()
    fig.savefig(OUTPUT_DIR / "train_test_accuracy.png", dpi=200, bbox_inches="tight")
    plt.close(fig)

    # 4. Top 20 feature importances
    importances = pd.Series(model.feature_importances_, index=X.columns)
    importances = importances.sort_values(ascending=False)
    importances.to_csv(OUTPUT_DIR / "feature_importance.csv", header=["importance"])
    top = importances.head(min(20, len(importances))).sort_values()
    fig, ax = plt.subplots(figsize=(9, 7))
    top.plot(kind="barh", ax=ax)
    ax.set_title("Top Feature Importances — Random Forest")
    ax.set_xlabel("Importance")
    ax.set_ylabel("Landmark feature")
    fig.tight_layout()
    fig.savefig(OUTPUT_DIR / "feature_importance.png", dpi=200, bbox_inches="tight")
    plt.close(fig)

    # Save reports and predictions for later analysis.
    pd.DataFrame(report_dict).T.to_csv(OUTPUT_DIR / "classification_report.csv")
    pd.DataFrame(
        {"actual_label": y_test.to_numpy(), "predicted_label": y_pred}
    ).to_csv(OUTPUT_DIR / "test_predictions.csv", index=False)

    metrics = {
        "dataset_file": str(DATASET_FILE),
        "dataset_rows_after_cleaning": int(len(y)),
        "number_of_classes": int(len(classes)),
        "training_samples": int(len(X_train)),
        "test_samples": int(len(X_test)),
        "n_estimators": N_ESTIMATORS,
        "test_size": TEST_SIZE,
        "random_state": RANDOM_STATE,
        "accuracy": float(accuracy),
        "training_accuracy": float(train_accuracy),
        "training_time_seconds": float(training_seconds),
        "test_prediction_time_seconds": float(prediction_seconds),
        "average_prediction_time_ms_per_sample": float(prediction_seconds / len(X_test) * 1000),
        "macro_avg": report_dict.get("macro avg", {}),
        "weighted_avg": report_dict.get("weighted avg", {}),
        "note": (
            "Evaluation uses a stratified random split. If multiple images are "
            "near-duplicates or come from the same recording/person, accuracy may "
            "overestimate performance on genuinely new signers or sessions."
        ),
    }
    with open(OUTPUT_DIR / "metrics.json", "w", encoding="utf-8") as f:
        json.dump(metrics, f, indent=2)

    # Save separately: does not overwrite models/sign_model.pkl or labels.json.
    joblib.dump(model, OUTPUT_DIR / "evaluated_random_forest.joblib")

    print("\nSaved results to:", OUTPUT_DIR.resolve())
    for filename in [
        "confusion_matrix.png",
        "per_class_metrics.png",
        "train_test_accuracy.png",
        "feature_importance.png",
        "classification_report.csv",
        "per_class_metrics.csv",
        "test_predictions.csv",
        "feature_importance.csv",
        "metrics.json",
        "evaluated_random_forest.joblib",
    ]:
        print(" -", filename)

    print("\nImportant: this script trains a separate evaluation model. It does not overwrite models/sign_model.pkl.")
    print("For a research paper, report the measured metrics only; do not treat these results as real-world signer-independent accuracy unless tested that way.")


if __name__ == "__main__":
    main()