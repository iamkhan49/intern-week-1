"""Run the whole Day 4 ML pipeline with one command.

    python3 day-04/main.py

Steps: generate dataset -> EDA -> preprocessing (median fill, stratified
train/test split, standardisation) -> train logistic regression and a
decision tree (both from scratch, see models/models.py) -> evaluate ->
save outputs:
  preprocessing/eda_summary.txt
  evaluation/evaluation_results.json and evaluation/evaluation_summary.txt
  predictions/predictions.csv
  models/model_summary.json
"""

import json
import subprocess
import sys
from pathlib import Path

import pandas as pd

BASE_DIR = Path(__file__).resolve().parent
for folder in ["preprocessing", "models", "evaluation"]:
    sys.path.insert(0, str(BASE_DIR / folder))

from evaluate import classification_metrics  # noqa: E402
from models import DecisionTreeClassifier, LogisticRegressionGD  # noqa: E402
from preprocess import (  # noqa: E402
    FEATURES,
    TARGET,
    eda_summary,
    load_and_clean,
    standardise,
    stratified_split,
)

DATASET_CSV = BASE_DIR / "dataset" / "hygiene_data.csv"


def main():
    # 1. Generate the dataset (deterministic) so the run is reproducible.
    subprocess.run(
        [sys.executable, str(BASE_DIR / "dataset" / "generate_dataset.py")], check=True
    )

    # 2. Load, clean and explore.
    df = load_and_clean(DATASET_CSV)
    eda = eda_summary(df)
    print("\n" + eda)
    (BASE_DIR / "preprocessing" / "eda_summary.txt").write_text(eda, encoding="utf-8")

    # 3. Train/test split + standardisation (train statistics only).
    train_df, test_df = stratified_split(df, test_ratio=0.25, seed=42)
    x_train, x_test, means, stds = standardise(train_df, test_df)
    y_train = train_df[TARGET].to_numpy()
    y_test = test_df[TARGET].to_numpy()
    print(f"Train rows: {len(train_df)}, test rows: {len(test_df)}")

    # 4. Train both models.
    logistic = LogisticRegressionGD(learning_rate=0.1, epochs=1000).fit(x_train, y_train)
    tree = DecisionTreeClassifier(max_depth=4, min_samples_split=10).fit(x_train, y_train)
    print(f"Logistic regression final training loss: {logistic.loss_history[-1]:.4f}")

    # 5. Evaluate on the held-out test set.
    results = {
        "logistic_regression": classification_metrics(y_test, logistic.predict(x_test)),
        "decision_tree": classification_metrics(y_test, tree.predict(x_test)),
    }
    summary_lines = ["Model Evaluation on Test Set", "============================"]
    for name, metrics in results.items():
        summary_lines.append(f"\n{name}:")
        for key, value in metrics.items():
            summary_lines.append(f"  {key}: {value}")
    summary = "\n".join(summary_lines) + "\n"
    print("\n" + summary)
    (BASE_DIR / "evaluation" / "evaluation_results.json").write_text(
        json.dumps(results, indent=2), encoding="utf-8"
    )
    (BASE_DIR / "evaluation" / "evaluation_summary.txt").write_text(
        summary, encoding="utf-8"
    )

    # 6. Save test-set predictions from both models.
    predictions = test_df[["facility_id"] + FEATURES + [TARGET]].copy()
    predictions["logistic_regression_prediction"] = logistic.predict(x_test)
    predictions["logistic_regression_probability"] = logistic.predict_proba(x_test).round(4)
    predictions["decision_tree_prediction"] = tree.predict(x_test)
    predictions.to_csv(BASE_DIR / "predictions" / "predictions.csv", index=False)
    print(f"Saved {len(predictions)} predictions to predictions/predictions.csv")

    # 7. Save a model summary (weights are for standardised features).
    model_summary = {
        "features": FEATURES,
        "target": TARGET,
        "train_rows": len(train_df),
        "test_rows": len(test_df),
        "feature_means_train": {f: round(float(means[f]), 4) for f in FEATURES},
        "feature_stds_train": {f: round(float(stds[f]), 4) for f in FEATURES},
        "logistic_regression": {
            "weights_standardised": {
                f: round(float(w), 4) for f, w in zip(FEATURES, logistic.weights)
            },
            "bias": round(float(logistic.bias), 4),
            "final_training_loss": round(logistic.loss_history[-1], 4),
        },
        "decision_tree": {"max_depth": tree.max_depth, "min_samples_split": 10},
        "test_metrics": results,
        "note": "scikit-learn was unavailable; both models are from-scratch "
                "NumPy implementations (see models/models.py).",
    }
    (BASE_DIR / "models" / "model_summary.json").write_text(
        json.dumps(model_summary, indent=2), encoding="utf-8"
    )
    print("Saved models/model_summary.json")


if __name__ == "__main__":
    main()
