"""Preprocessing for the hygiene-risk dataset.

Steps: load CSV -> fill missing values with the column median -> split into
train/test (stratified, so both parts keep the same class balance) ->
standardise features using the TRAINING mean/std only (using test data for
scaling would leak information from the test set into training).

The decision tree does not need scaling, but both models receive the same
prepared data so the comparison is fair.
"""

import numpy as np
import pandas as pd

FEATURES = [
    "cleanliness_score",
    "odor_score",
    "waste_level",
    "complaints",
    "footfall",
    "hours_since_cleaning",
]
TARGET = "hygiene_risk"


def load_and_clean(path):
    df = pd.read_csv(path)
    for column in FEATURES:
        df[column] = pd.to_numeric(df[column], errors="coerce")
        df[column] = df[column].fillna(df[column].median())
    return df


def stratified_split(df, test_ratio=0.25, seed=42):
    """Split so train and test keep roughly the same high-risk percentage."""
    rng = np.random.default_rng(seed)
    test_indices = []
    for label in sorted(df[TARGET].unique()):
        indices = df.index[df[TARGET] == label].to_numpy()
        rng.shuffle(indices)
        test_indices.extend(indices[: int(len(indices) * test_ratio)])
    test_mask = df.index.isin(test_indices)
    return df[~test_mask].reset_index(drop=True), df[test_mask].reset_index(drop=True)


def standardise(train_df, test_df):
    """Return (X_train, X_test, means, stds) with features scaled to mean 0."""
    means = train_df[FEATURES].mean()
    stds = train_df[FEATURES].std(ddof=0).replace(0, 1)
    x_train = ((train_df[FEATURES] - means) / stds).to_numpy(dtype=float)
    x_test = ((test_df[FEATURES] - means) / stds).to_numpy(dtype=float)
    return x_train, x_test, means, stds


def eda_summary(df):
    """Short exploratory-data-analysis notes as text."""
    lines = [
        "Exploratory Data Analysis",
        "=========================",
        f"Rows: {len(df)}",
        f"High-risk (1): {int(df[TARGET].sum())} "
        f"({df[TARGET].mean() * 100:.1f}%), low-risk (0): {int((1 - df[TARGET]).sum())}",
        "",
        "Feature averages by class:",
        df.groupby(TARGET)[FEATURES].mean().round(2).to_string(),
        "",
        "Correlation of each feature with hygiene_risk:",
    ]
    for feature in FEATURES:
        lines.append(f"  {feature}: {df[feature].corr(df[TARGET]):.2f}")
    return "\n".join(lines) + "\n"
