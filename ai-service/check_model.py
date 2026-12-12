import joblib
from pathlib import Path

for path in Path(".").rglob("*"):
    if path.suffix in [".pkl", ".joblib"]:
        print("\nFile:", path)

        try:
            model = joblib.load(path)

            if hasattr(model, "classes_"):
                print("Total Classes:", len(model.classes_))
                print("Classes:", model.classes_)

                if hasattr(model, "n_features_in_"):
                    print("Features:", model.n_features_in_)
            else:
                print("No direct classes_ attribute")

        except Exception as e:
            print("Error:", e)