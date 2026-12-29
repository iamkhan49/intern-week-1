"""Analyse the cleaned facility dataset with NumPy and Pandas.

Prints a summary and saves it to analysis/analysis_summary.txt.

Run from the repository root (after clean_data.py):
    python3 day-03/analysis/analyze_data.py
"""

from pathlib import Path

import numpy as np
import pandas as pd

BASE_DIR = Path(__file__).resolve().parent.parent
CLEANED_CSV = BASE_DIR / "dataset" / "facility_data_cleaned.csv"
SUMMARY_FILE = Path(__file__).resolve().parent / "analysis_summary.txt"
NUMERIC_COLUMNS = ["cleanliness_score", "odor_score", "footfall", "complaints"]


def build_summary(df):
    lines = ["Facility Data Analysis Summary", "==============================", ""]
    lines.append(f"Rows analysed: {len(df)}")
    lines.append(f"Locations: {', '.join(sorted(df['location'].unique()))}")
    lines.append(
        f"Inspection period: {df['inspection_date'].min().date()} to "
        f"{df['inspection_date'].max().date()}"
    )
    lines.append("")
    lines.append("Descriptive statistics (NumPy):")
    for column in NUMERIC_COLUMNS:
        values = df[column].to_numpy(dtype=float)
        lines.append(
            f"  {column}: mean={np.mean(values):.2f}, median={np.median(values):.2f}, "
            f"std={np.std(values):.2f}, min={np.min(values):.1f}, max={np.max(values):.1f}"
        )
    lines.append("")
    lines.append("Average cleanliness and total complaints by location:")
    by_location = (
        df.groupby("location")
        .agg(
            inspections=("facility_id", "count"),
            avg_cleanliness=("cleanliness_score", "mean"),
            avg_odor=("odor_score", "mean"),
            avg_footfall=("footfall", "mean"),
            total_complaints=("complaints", "sum"),
        )
        .round(2)
        .sort_values("avg_cleanliness")
    )
    lines.append(by_location.to_string())
    lines.append("")
    lines.append("Average cleanliness by waste level:")
    lines.append(
        df.groupby("waste_level")["cleanliness_score"].mean().round(2).to_string()
    )
    lines.append("")
    lines.append("Average cleanliness by water availability:")
    lines.append(
        df.groupby("water_availability")["cleanliness_score"].mean().round(2).to_string()
    )
    lines.append("")
    lines.append("Correlations with complaints:")
    for column in ["cleanliness_score", "odor_score", "footfall"]:
        correlation = np.corrcoef(df[column], df["complaints"])[0, 1]
        lines.append(f"  {column} vs complaints: {correlation:.2f}")
    lines.append("")
    worst = by_location.index[0]
    best = by_location.index[-1]
    lines.append(
        f"Lowest average cleanliness: {worst} "
        f"({by_location.loc[worst, 'avg_cleanliness']:.2f}); "
        f"highest: {best} ({by_location.loc[best, 'avg_cleanliness']:.2f})."
    )
    return "\n".join(lines) + "\n"


def main():
    df = pd.read_csv(CLEANED_CSV, parse_dates=["inspection_date"])
    summary = build_summary(df)
    print(summary, end="")
    SUMMARY_FILE.write_text(summary, encoding="utf-8")
    print(f"Summary saved to analysis/{SUMMARY_FILE.name}")


if __name__ == "__main__":
    main()
