
import os
import time
import pandas as pd
import matplotlib.pyplot as plt

from sklearn.ensemble import RandomForestClassifier
from sklearn.model_selection import train_test_split
from sklearn.metrics import (
    confusion_matrix,
    classification_report,
    accuracy_score
)
from sklearn.preprocessing import LabelEncoder
from sklearn.utils.multiclass import unique_labels

# -------------------------------
# 1. CONFIGURATION
# -------------------------------

DATASET_FILE = "dataset/processed/landmarks_cleaned.csv"
OUTPUT_DIR = "evaluation_results_cleaned"

os.makedirs(OUTPUT_DIR, exist_ok=True)

# -------------------------------
# 2. LOAD DATASET
# -------------------------------

print("Loading cleaned dataset...")

df = pd.read_csv(DATASET_FILE)

X = df.drop(columns=["label"])
y = df["label"].astype(str)

# Convert labels into numeric IDs
encoder = LabelEncoder()
y_encoded = encoder.fit_transform(y)

class_names = encoder.classes_

print("Total samples:", len(df))
print("Total features:", X.shape[1])
print("Total classes:", len(class_names))

# -------------------------------
# 3. TRAIN-TEST SPLIT
# -------------------------------

X_train, X_test, y_train, y_test = train_test_split(
    X,
    y_encoded,
    test_size=0.20,
    random_state=42,
    stratify=y_encoded
)

print("Training samples:", len(X_train))
print("Testing samples:", len(X_test))

# -------------------------------
# 4. DEFINE MODELS
# -------------------------------

models = {
    "Baseline": RandomForestClassifier(
        n_estimators=200,
        random_state=42,
        n_jobs=-1,
        class_weight=None
    ),

    "Refined": RandomForestClassifier(
        n_estimators=300,
        random_state=42,
        n_jobs=-1,
        class_weight="balanced"
    )
}

comparison_results = []

# -------------------------------
# 5. TRAIN AND EVALUATE
# -------------------------------

for model_name, model in models.items():

    print(f"\nTraining {model_name} model...")

    start_time = time.time()
    model.fit(X_train, y_train)
    training_time = time.time() - start_time

    y_pred = model.predict(X_test)

    accuracy = accuracy_score(y_test, y_pred)

    report = classification_report(
        y_test,
        y_pred,
        labels=range(len(class_names)),
        target_names=class_names,
        output_dict=True,
        zero_division=0
    )

    report_df = pd.DataFrame(report).transpose()

    report_df.to_csv(
        os.path.join(
            OUTPUT_DIR,
            f"{model_name.lower()}_classification_report.csv"
        )
    )

    # -------------------------------
    # 6. CONFUSION MATRIX
    # -------------------------------

    cm = confusion_matrix(
        y_test,
        y_pred,
        labels=range(len(class_names))
    )

    plt.figure(figsize=(18, 15))
    plt.imshow(cm, interpolation="nearest", cmap="Blues")
    plt.title(f"{model_name} Random Forest Confusion Matrix")
    plt.colorbar()

    ticks = range(len(class_names))

    plt.xticks(ticks, class_names, rotation=90, fontsize=8)
    plt.yticks(ticks, class_names, fontsize=8)

    plt.xlabel("Predicted Label")
    plt.ylabel("Actual Label")
    plt.tight_layout()

    plt.savefig(
        os.path.join(
            OUTPUT_DIR,
            f"{model_name.lower()}_confusion_matrix.png"
        ),
        dpi=300,
        bbox_inches="tight"
    )

    plt.close()

    # Save individual confusion matrix data
    pd.DataFrame(
        cm,
        index=class_names,
        columns=class_names
    ).to_csv(
        os.path.join(
            OUTPUT_DIR,
            f"{model_name.lower()}_confusion_matrix.csv"
        )
    )

    comparison_results.append({
        "Model": model_name,
        "Accuracy": accuracy,
        "Macro Precision": report["macro avg"]["precision"],
        "Macro Recall": report["macro avg"]["recall"],
        "Macro F1 Score": report["macro avg"]["f1-score"],
        "Weighted F1 Score": report["weighted avg"]["f1-score"],
        "Training Time (seconds)": training_time
    })

    print(f"{model_name} Accuracy: {accuracy:.4f}")
    print(f"{model_name} Training Time: {training_time:.2f} seconds")

# -------------------------------
# 7. SAVE MODEL COMPARISON
# -------------------------------

comparison_df = pd.DataFrame(comparison_results)

comparison_df.to_csv(
    os.path.join(OUTPUT_DIR, "model_comparison.csv"),
    index=False
)

print("\n========== MODEL COMPARISON ==========")
print(comparison_df.to_string(index=False))

print("\nAll evaluation files saved in:", OUTPUT_DIR)
print("Production model files were not modified.")
