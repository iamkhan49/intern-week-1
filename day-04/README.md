# Day 4 — Machine Learning: Hygiene Risk Prediction

## Project Overview

Day 4 builds a binary classification model that predicts whether a facility is at **high hygiene risk** (`hygiene_risk = 1`) or low risk (`0`) from inspection features. Two algorithms are trained and compared on a held-out test set: logistic regression and a decision tree.

> **Honest note on tooling:** scikit-learn was **not available** in this environment, so both models are implemented **from scratch** using only NumPy (`models/models.py`): logistic regression trained by gradient descent on log-loss, and a CART-style decision tree that chooses splits by Gini impurity. Evaluation metrics are also implemented from scratch (`evaluation/evaluate.py`). This shows what a library like scikit-learn does internally.

## Problem Statement

Inspectors cannot visit every facility every day. If a model can flag facilities that are likely to become a hygiene risk — from cleanliness, odor, waste, complaints, footfall and time since last cleaning — cleaning teams can prioritise those locations before complaints rise.

## Features

- **Dataset** (`dataset/hygiene_data.csv`, 240 rows, generated deterministically with seed 7 by `dataset/generate_dataset.py`): features `cleanliness_score`, `odor_score`, `waste_level` (0 = low, 1 = medium, 2 = high), `complaints`, `footfall`, `hours_since_cleaning`; target `hygiene_risk`. 152 rows (63.3%) are high-risk and 88 (36.7%) low-risk. A few missing values are included so preprocessing must handle them. The label comes from a hidden risk score plus noise, so the data is learnable but not perfectly separable.
- **EDA** (`preprocessing/eda_summary.txt`, generated): class balance, feature averages per class, and feature–target correlations. Cleanliness correlates −0.72 with risk, odor +0.68, complaints +0.66, waste level +0.62, hours since cleaning +0.31, footfall +0.19.
- **Preprocessing** (`preprocessing/preprocess.py`): median fill for missing values, stratified 75/25 train/test split (180 train / 60 test, same class balance in both), standardisation using training-set mean/std only (to avoid test-set leakage).
- **Models** (`models/models.py`): `LogisticRegressionGD` (learning rate 0.1, 1000 epochs) and `DecisionTreeClassifier` (max depth 4, min samples to split 10).
- **Evaluation** (`evaluation/evaluation_results.json`, `evaluation/evaluation_summary.txt`): accuracy, precision, recall, F1-score and confusion matrix for both models.
- **Predictions** (`predictions/predictions.csv`): 60 test rows with actual label, both models' predictions, and the logistic-regression probability.
- **Model summary** (`models/model_summary.json`): features, scaling statistics, learned logistic-regression weights, tree settings, and test metrics.

## Technology Stack

- Python 3.12, NumPy 1.26.4, Pandas 2.1.4
- scikit-learn: **not available** — models and metrics are from-scratch NumPy implementations
- CSV/JSON/text files for data and outputs

## Architecture

```
day-04/
├── main.py                        # one command runs the whole pipeline
├── dataset/
│   ├── generate_dataset.py        # creates hygiene_data.csv (seed 7)
│   └── hygiene_data.csv           # 240 rows
├── preprocessing/
│   ├── preprocess.py              # clean, split, standardise, EDA text
│   └── eda_summary.txt            # generated EDA notes
├── models/
│   ├── models.py                  # logistic regression + decision tree (from scratch)
│   └── model_summary.json         # generated: weights, settings, metrics
├── evaluation/
│   ├── evaluate.py                # accuracy/precision/recall/F1/confusion matrix
│   ├── evaluation_results.json    # generated metrics
│   └── evaluation_summary.txt     # generated metrics (readable)
└── predictions/
    └── predictions.csv            # generated test-set predictions
```

Pipeline: generate → EDA → preprocess → train both models → evaluate → save predictions and summaries. All paths are relative to the script location, so it runs from the repository root.

## Database Design

Not applicable — data is stored in CSV/JSON files. Dataset schema: `facility_id` (integer), `cleanliness_score` (0–10), `odor_score` (0–10), `waste_level` (0/1/2), `complaints` (count), `footfall` (people per day), `hours_since_cleaning` (hours), `hygiene_risk` (target, 0/1).

## API Documentation

Not applicable — no HTTP API. The model API mirrors the scikit-learn style: `model.fit(X, y)`, `model.predict(X)`, and for logistic regression `model.predict_proba(X)`. `classification_metrics(y_true, y_pred)` in `evaluation/evaluate.py` returns accuracy, precision, recall, F1-score and the confusion matrix `[[TN, FP], [FN, TP]]`.

## Installation

```bash
pip install numpy pandas
```

No scikit-learn is required (it was unavailable; see the note above).

## Environment Variables

None.

## How to Run

From the repository root, one command runs everything end to end:

```bash
python3 day-04/main.py
```

This regenerates the dataset, prints EDA and evaluation results, and rewrites `preprocessing/eda_summary.txt`, `evaluation/evaluation_results.json`, `evaluation/evaluation_summary.txt`, `predictions/predictions.csv` and `models/model_summary.json`.

## Screenshots

None — this is a command-line ML pipeline. Results are in `evaluation/evaluation_summary.txt` and `predictions/predictions.csv`.

## Model Performance (actual test-set results, 60 rows)

| Model | Accuracy | Precision | Recall | F1-score | Confusion matrix [[TN, FP], [FN, TP]] |
| --- | --- | --- | --- | --- | --- |
| Logistic regression (from scratch) | **0.9333** | **0.9474** | **0.9474** | **0.9474** | [[20, 2], [2, 36]] |
| Decision tree (from scratch) | 0.8667 | 0.8750 | 0.9211 | 0.8974 | [[17, 5], [3, 35]] |

Logistic regression performs better on every metric here, which makes sense: the underlying risk score is roughly a weighted sum of the features, and logistic regression learns exactly that kind of boundary. Its final training log-loss was 0.0953. The largest standardised weights are hours since cleaning (+1.78) and cleanliness (−1.74 — cleaner means lower risk), followed by odor (+1.62), waste level (+1.33) and complaints (+1.28), matching the EDA correlations. The decision tree still catches 35 of 38 high-risk facilities (recall 0.9211) but raises more false alarms (5 false positives vs 2).

## Challenges Faced

- **scikit-learn missing:** the usual `LogisticRegression` / `DecisionTreeClassifier` / metrics imports were unavailable.
- **Class imbalance:** 63.3% high-risk, so a lazy "always predict high-risk" model would already score ~63% accuracy; accuracy alone is not enough.
- **Feature scales differ wildly** (footfall in hundreds vs scores in 0–10), which breaks gradient descent if features are not scaled.
- **Data leakage risk:** scaling with statistics from the full dataset would leak test information into training.

## Solutions

- Implemented both algorithms and all metrics from scratch with NumPy, keeping the familiar `fit`/`predict` interface.
- Stratified train/test split so both sets keep the class balance, and reported precision/recall/F1/confusion matrix alongside accuracy.
- Standardised features (mean 0, std 1) using **training-set** statistics only; both models receive the same prepared data for a fair comparison.
- Limited tree depth (4) and minimum split size (10) to reduce overfitting on 180 training rows.

## Future Improvements

- Train on real inspection data with more rows and more locations.
- Try scikit-learn models (random forest, gradient boosting) once available, and compare against these from-scratch baselines.
- Tune the decision threshold for logistic regression to trade precision vs recall (missing a high-risk facility may cost more than a false alarm).
- Add cross-validation instead of a single train/test split for more reliable estimates.
- Serve the model behind a small API so an inspection app can request a risk score.
