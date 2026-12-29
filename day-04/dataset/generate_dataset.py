"""Generate the hygiene-risk dataset (deterministic, seed 7).

Each row is one facility inspection. The target `hygiene_risk` is 1 (high
risk) or 0 (low risk). It is derived from a hidden risk score that increases
with odor, waste, complaints, footfall and hours since cleaning, and
decreases with cleanliness, plus some random noise - so the relationship is
learnable but not perfectly separable, like real data.

Features: cleanliness_score, odor_score, waste_level (0=low, 1=medium,
2=high), complaints, footfall, hours_since_cleaning.
A few missing values are inserted so preprocessing has to handle them.

Run from the repository root:
    python3 day-04/dataset/generate_dataset.py
"""

import csv
import random
from pathlib import Path

OUTPUT = Path(__file__).resolve().parent / "hygiene_data.csv"


def generate_rows(count=240):
    rng = random.Random(7)
    rows = []
    for facility_id in range(1, count + 1):
        cleanliness = round(rng.uniform(2, 10), 1)
        odor = round(min(10, max(0, 10 - cleanliness + rng.gauss(0, 1.2))), 1)
        waste_level = 2 if cleanliness < 4.5 else 1 if cleanliness < 7 else 0
        if rng.random() < 0.2:
            waste_level = rng.choice([0, 1, 2])
        footfall = int(rng.uniform(50, 1200))
        hours = round(rng.uniform(1, 72), 1)
        complaints = int(max(0, (10 - cleanliness) * rng.uniform(0.3, 1.2) + hours / 24))
        risk_score = (
            -0.55 * cleanliness
            + 0.35 * odor
            + 0.9 * waste_level
            + 0.25 * complaints
            + 0.0012 * footfall
            + 0.045 * hours
            + rng.gauss(0, 0.7)
        )
        rows.append(
            {
                "facility_id": facility_id,
                "cleanliness_score": cleanliness,
                "odor_score": odor,
                "waste_level": waste_level,
                "complaints": complaints,
                "footfall": footfall,
                "hours_since_cleaning": hours,
                "hygiene_risk": 1 if risk_score > 0.5 else 0,
            }
        )
    # A few missing values for the preprocessing step to handle.
    rows[5]["odor_score"] = ""
    rows[40]["complaints"] = ""
    rows[90]["hours_since_cleaning"] = ""
    return rows


def main():
    rows = generate_rows()
    with open(OUTPUT, "w", newline="", encoding="utf-8") as file:
        writer = csv.DictWriter(file, fieldnames=list(rows[0].keys()))
        writer.writeheader()
        writer.writerows(rows)
    positives = sum(row["hygiene_risk"] for row in rows)
    print(f"Wrote {len(rows)} rows to {OUTPUT.name} "
          f"({positives} high-risk, {len(rows) - positives} low-risk)")


if __name__ == "__main__":
    main()
