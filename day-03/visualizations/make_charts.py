"""Create charts from the cleaned facility dataset with Matplotlib.

Charts are saved as SVG files (text format) in this folder:
  1. bar_avg_cleanliness_by_location.svg  (bar chart)
  2. bar_total_complaints_by_location.svg (bar chart)
  3. histogram_cleanliness_score.svg      (histogram)
  4. scatter_footfall_vs_complaints.svg   (scatter plot)
  5. box_cleanliness_by_location.svg      (box plot - extra chart)

Run from the repository root (after clean_data.py):
    python3 day-03/visualizations/make_charts.py
"""

from pathlib import Path

import matplotlib

matplotlib.use("Agg")  # no display needed; just write files
import matplotlib.pyplot as plt
import pandas as pd

BASE_DIR = Path(__file__).resolve().parent.parent
CLEANED_CSV = BASE_DIR / "dataset" / "facility_data_cleaned.csv"
OUTPUT_DIR = Path(__file__).resolve().parent


def save(fig, filename):
    path = OUTPUT_DIR / filename
    fig.tight_layout()
    fig.savefig(path, format="svg")
    plt.close(fig)
    print(f"Saved visualizations/{filename}")
    return path


def main():
    df = pd.read_csv(CLEANED_CSV)

    # 1. Bar chart: average cleanliness by location
    avg_cleanliness = df.groupby("location")["cleanliness_score"].mean().sort_values()
    fig, ax = plt.subplots(figsize=(8, 4.5))
    ax.bar(avg_cleanliness.index, avg_cleanliness.values, color="#7a3b4f")
    ax.set_title("Average cleanliness score by location")
    ax.set_ylabel("Cleanliness score (0-10)")
    ax.set_ylim(0, 10)
    plt.setp(ax.get_xticklabels(), rotation=20, ha="right")
    save(fig, "bar_avg_cleanliness_by_location.svg")

    # 2. Bar chart: total complaints by location
    total_complaints = df.groupby("location")["complaints"].sum().sort_values(ascending=False)
    fig, ax = plt.subplots(figsize=(8, 4.5))
    ax.bar(total_complaints.index, total_complaints.values, color="#b8860b")
    ax.set_title("Total complaints by location")
    ax.set_ylabel("Complaints")
    plt.setp(ax.get_xticklabels(), rotation=20, ha="right")
    save(fig, "bar_total_complaints_by_location.svg")

    # 3. Histogram: distribution of cleanliness scores
    fig, ax = plt.subplots(figsize=(8, 4.5))
    ax.hist(df["cleanliness_score"], bins=10, color="#4f7a5b", edgecolor="white")
    ax.set_title("Distribution of cleanliness scores")
    ax.set_xlabel("Cleanliness score (0-10)")
    ax.set_ylabel("Number of inspections")
    save(fig, "histogram_cleanliness_score.svg")

    # 4. Scatter plot: footfall vs complaints, coloured by cleanliness
    fig, ax = plt.subplots(figsize=(8, 4.5))
    scatter = ax.scatter(
        df["footfall"], df["complaints"], c=df["cleanliness_score"], cmap="RdYlGn"
    )
    ax.set_title("Footfall vs complaints (colour = cleanliness score)")
    ax.set_xlabel("Footfall")
    ax.set_ylabel("Complaints")
    fig.colorbar(scatter, ax=ax, label="Cleanliness score")
    save(fig, "scatter_footfall_vs_complaints.svg")

    # 5. Extra chart: box plot of cleanliness spread per location
    locations = sorted(df["location"].unique())
    data = [df[df["location"] == location]["cleanliness_score"] for location in locations]
    fig, ax = plt.subplots(figsize=(8, 4.5))
    ax.boxplot(data, labels=locations)
    ax.set_title("Cleanliness score spread by location")
    ax.set_ylabel("Cleanliness score (0-10)")
    plt.setp(ax.get_xticklabels(), rotation=20, ha="right")
    save(fig, "box_cleanliness_by_location.svg")


if __name__ == "__main__":
    main()
