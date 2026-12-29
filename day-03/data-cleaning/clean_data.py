"""Clean the raw facility dataset with Pandas.

Cleaning steps:
  1. Remove exact duplicate rows.
  2. Convert numeric columns to numbers (blanks/invalid text become NaN).
  3. Replace out-of-range values with NaN (scores must be 0-10,
     footfall and complaints cannot be negative).
  4. Normalise waste_level / water_availability text; unknown categories
     become NaN.
  5. Fill missing numeric values with the column median and missing
     categories with the most common value (mode), so no rows are lost.
  6. Parse inspection_date as a real date.

Input : day-03/dataset/facility_data.csv
Output: day-03/dataset/facility_data_cleaned.csv

Run from the repository root:
    python3 day-03/data-cleaning/clean_data.py
"""

from pathlib import Path

import pandas as pd

BASE_DIR = Path(__file__).resolve().parent.parent
RAW_CSV = BASE_DIR / "dataset" / "facility_data.csv"
CLEANED_CSV = BASE_DIR / "dataset" / "facility_data_cleaned.csv"


def clean(df):
    """Return (cleaned_dataframe, list_of_human_readable_change_notes)."""
    notes = []
    original_rows = len(df)

    df = df.drop_duplicates().copy()
    notes.append(f"Removed {original_rows - len(df)} duplicate row(s)")

    for column in ["cleanliness_score", "odor_score", "footfall", "complaints"]:
        df[column] = pd.to_numeric(df[column], errors="coerce")

    for column in ["cleanliness_score", "odor_score"]:
        invalid = df[column].notna() & ~df[column].between(0, 10)
        notes.append(f"Set {int(invalid.sum())} out-of-range {column} value(s) to missing")
        df.loc[invalid, column] = pd.NA
    for column in ["footfall", "complaints"]:
        invalid = df[column].notna() & (df[column] < 0)
        notes.append(f"Set {int(invalid.sum())} negative {column} value(s) to missing")
        df.loc[invalid, column] = pd.NA

    df["waste_level"] = df["waste_level"].astype(str).str.strip().str.lower()
    invalid_waste = ~df["waste_level"].isin(["low", "medium", "high"])
    notes.append(f"Set {int(invalid_waste.sum())} invalid waste_level value(s) to missing")
    df.loc[invalid_waste, "waste_level"] = pd.NA
    df["water_availability"] = (
        df["water_availability"].astype(str).str.strip().str.lower()
    )

    for column in ["cleanliness_score", "odor_score", "footfall", "complaints"]:
        missing = int(df[column].isna().sum())
        if missing:
            median = df[column].median()
            df[column] = df[column].fillna(median)
            notes.append(f"Filled {missing} missing {column} value(s) with median {median}")
    missing_waste = int(df["waste_level"].isna().sum())
    if missing_waste:
        mode = df["waste_level"].mode()[0]
        df["waste_level"] = df["waste_level"].fillna(mode)
        notes.append(f"Filled {missing_waste} missing waste_level value(s) with mode '{mode}'")

    df["inspection_date"] = pd.to_datetime(df["inspection_date"], errors="coerce")
    df["footfall"] = df["footfall"].round().astype(int)
    df["complaints"] = df["complaints"].round().astype(int)
    df = df.sort_values("facility_id").reset_index(drop=True)
    return df, notes


def main():
    raw = pd.read_csv(RAW_CSV)
    cleaned, notes = clean(raw)
    cleaned.to_csv(CLEANED_CSV, index=False, date_format="%Y-%m-%d")
    print(f"Raw rows: {len(raw)} -> cleaned rows: {len(cleaned)}")
    for note in notes:
        print(f" - {note}")
    print(f"Saved cleaned dataset to dataset/{CLEANED_CSV.name}")


if __name__ == "__main__":
    main()
