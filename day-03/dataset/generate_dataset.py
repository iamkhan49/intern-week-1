"""Generate the raw facility-inspection dataset (deterministic, seed 42).

The raw CSV intentionally contains data-quality problems so the cleaning
step has something real to fix:
  * 2 exact duplicate rows
  * missing values (cleanliness_score, odor_score, complaints)
  * invalid values: cleanliness_score = 15 (scale is 0-10),
    odor_score = -2, footfall = -50, waste_level = "unknown"
These are documented in day-03/README.md.

Run from the repository root:
    python3 day-03/dataset/generate_dataset.py
"""

import csv
import random
from datetime import date, timedelta
from pathlib import Path

OUTPUT = Path(__file__).resolve().parent / "facility_data.csv"
LOCATIONS = ["Railway Station", "Bus Stand", "Market", "School", "Hospital", "Public Park"]
# Busier places tend to be dirtier and get more complaints in this sample.
LOCATION_PROFILE = {
    "Railway Station": {"cleanliness": 5.5, "footfall": 900},
    "Bus Stand": {"cleanliness": 5.0, "footfall": 700},
    "Market": {"cleanliness": 6.0, "footfall": 650},
    "School": {"cleanliness": 8.0, "footfall": 400},
    "Hospital": {"cleanliness": 8.5, "footfall": 350},
    "Public Park": {"cleanliness": 7.0, "footfall": 300},
}
WASTE_LEVELS = ["low", "medium", "high"]


def generate_rows():
    rng = random.Random(42)
    rows = []
    start = date(2026, 11, 1)
    facility_id = 1
    for index in range(60):
        location = LOCATIONS[index % len(LOCATIONS)]
        profile = LOCATION_PROFILE[location]
        cleanliness = round(min(10, max(0, rng.gauss(profile["cleanliness"], 1.2))), 1)
        odor = round(min(10, max(0, 10 - cleanliness + rng.gauss(0, 1.0))), 1)
        waste = "high" if cleanliness < 5 else "medium" if cleanliness < 7 else "low"
        if rng.random() < 0.15:
            waste = rng.choice(WASTE_LEVELS)
        rows.append(
            {
                "facility_id": facility_id,
                "location": location,
                "cleanliness_score": cleanliness,
                "odor_score": odor,
                "waste_level": waste,
                "water_availability": rng.choice(["yes", "yes", "yes", "no"]),
                "footfall": int(max(20, rng.gauss(profile["footfall"], 120))),
                "complaints": int(max(0, (10 - cleanliness) * rng.uniform(0.5, 1.5))),
                "inspection_date": (start + timedelta(days=index)).isoformat(),
            }
        )
        facility_id += 1

    # Intentional data-quality problems (see module docstring).
    rows[3]["cleanliness_score"] = ""      # missing
    rows[10]["odor_score"] = ""            # missing
    rows[17]["complaints"] = ""            # missing
    rows[22]["cleanliness_score"] = 15     # invalid: above the 0-10 scale
    rows[28]["odor_score"] = -2            # invalid: below the 0-10 scale
    rows[35]["footfall"] = -50             # invalid: negative footfall
    rows[41]["waste_level"] = "unknown"    # invalid category
    rows.append(dict(rows[0]))             # exact duplicate
    rows.append(dict(rows[5]))             # exact duplicate
    return rows


def main():
    rows = generate_rows()
    fieldnames = [
        "facility_id", "location", "cleanliness_score", "odor_score",
        "waste_level", "water_availability", "footfall", "complaints",
        "inspection_date",
    ]
    with open(OUTPUT, "w", newline="", encoding="utf-8") as file:
        writer = csv.DictWriter(file, fieldnames=fieldnames)
        writer.writeheader()
        writer.writerows(rows)
    print(f"Wrote {len(rows)} raw rows to {OUTPUT.name}")


if __name__ == "__main__":
    main()
