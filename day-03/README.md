# Day 3 — Data Cleaning, Analysis and Visualization (Facility Inspections)

## Project Overview

Day 3 works with a facility-inspection dataset (cleanliness of public places such as a bus stand, market, school and hospital). The pipeline generates a raw dataset with realistic data-quality problems, cleans it with Pandas, analyses it with NumPy/Pandas, and produces five charts with Matplotlib (saved as SVG text files).

## Problem Statement

Raw inspection data is messy: duplicate entries, missing scores and impossible values (for example a cleanliness score of 15 on a 0–10 scale). Before anyone can decide which locations need attention, the data must be cleaned, summarised, and visualised so patterns — such as which location is dirtiest and whether dirtier places get more complaints — become obvious.

## Features

- **Dataset** (`dataset/facility_data.csv`, 62 raw rows): fields `facility_id`, `location`, `cleanliness_score`, `odor_score`, `waste_level`, `water_availability`, `footfall`, `complaints`, `inspection_date`. Generated deterministically (seed 42) by `dataset/generate_dataset.py`.
- **Intentional data-quality problems in the raw file** (so cleaning is demonstrable): 2 exact duplicate rows; missing `cleanliness_score`, `odor_score` and `complaints` values; invalid values `cleanliness_score = 15`, `odor_score = -2`, `footfall = -50`, and `waste_level = "unknown"`.
- **Cleaning** (`data-cleaning/clean_data.py`) → `dataset/facility_data_cleaned.csv` (60 rows): removes duplicates, converts numeric columns, turns out-of-range values into missing, normalises category text, fills missing numbers with the column median and missing categories with the mode, parses dates.
- **Analysis** (`analysis/analyze_data.py`) → `analysis/analysis_summary.txt`: NumPy descriptive statistics (mean/median/std/min/max), per-location averages, averages by waste level and water availability, and correlations with complaints.
- **Visualizations** (`visualizations/make_charts.py`): 2 bar charts, 1 histogram, 1 scatter plot, 1 box plot (SVG).
- **One-command pipeline:** `python3 day-03/run_all.py` runs generate → clean → analyse → chart.

## Technology Stack

- Python 3.12, Pandas 2.1.4, NumPy 1.26.4, Matplotlib 3.6.3
- CSV files for data storage; SVG files for charts

## Architecture

```
day-03/
├── run_all.py                       # runs the 4 steps below in order
├── dataset/
│   ├── generate_dataset.py          # creates the raw CSV (seed 42)
│   ├── facility_data.csv            # raw data (62 rows, with errors)
│   └── facility_data_cleaned.csv    # cleaned data (60 rows)
├── data-cleaning/clean_data.py      # raw CSV -> cleaned CSV
├── analysis/
│   ├── analyze_data.py              # cleaned CSV -> summary
│   └── analysis_summary.txt         # generated summary
└── visualizations/
    ├── make_charts.py               # cleaned CSV -> 5 SVG charts
    └── *.svg
```

Each script finds its input/output files relative to its own location, so all commands work from the repository root.

## Database Design

Not applicable — data is stored in CSV files. The cleaned dataset schema is: `facility_id` (integer id), `location` (text), `cleanliness_score` (0–10), `odor_score` (0–10, higher = worse smell), `waste_level` (`low`/`medium`/`high`), `water_availability` (`yes`/`no`), `footfall` (people per day, ≥ 0), `complaints` (≥ 0), `inspection_date` (`YYYY-MM-DD`).

## API Documentation

Not applicable — no HTTP API; this is a batch data pipeline. The script interfaces are: `generate_dataset.py` writes `dataset/facility_data.csv`; `clean_data.py` reads it and writes `dataset/facility_data_cleaned.csv`; `analyze_data.py` and `make_charts.py` read the cleaned CSV and write the summary text file and SVG charts respectively.

## Installation

```bash
pip install pandas numpy matplotlib
```

(These were already available in the working environment; versions are listed under Technology Stack.)

## Environment Variables

None.

## How to Run

From the repository root:

```bash
python3 day-03/run_all.py
```

Or step by step:

```bash
python3 day-03/dataset/generate_dataset.py
python3 day-03/data-cleaning/clean_data.py
python3 day-03/analysis/analyze_data.py
python3 day-03/visualizations/make_charts.py
```

## Screenshots

No screenshots; the charts are the visual output (open them in any browser):

- `visualizations/bar_avg_cleanliness_by_location.svg` — bar chart, average cleanliness by location
- `visualizations/bar_total_complaints_by_location.svg` — bar chart, total complaints by location
- `visualizations/histogram_cleanliness_score.svg` — histogram of cleanliness scores
- `visualizations/scatter_footfall_vs_complaints.svg` — scatter plot, footfall vs complaints (colour = cleanliness)
- `visualizations/box_cleanliness_by_location.svg` — box plot (extra chart), cleanliness spread per location

## Key Insights (from the actual analysis output)

Numbers below are taken from `analysis/analysis_summary.txt` (60 cleaned inspections, 10 per location, 2026-11-01 to 2026-12-30; overall mean cleanliness 6.36/10).

1. **Bus Stand and Market need attention first.** Bus Stand has the lowest average cleanliness (4.79/10) and the most complaints (47 total), followed by Market (5.17/10, 39 complaints) and Railway Station (5.60/10, 42 complaints). Hospital (7.92/10, 13 complaints) and School (7.80/10, 11 complaints) are the cleanest.
2. **Dirtier facilities get far more complaints.** Cleanliness vs complaints correlation is **−0.81** (strong negative), while odor vs complaints is **+0.60**. Improving cleanliness/odor should directly reduce complaints.
3. **Busy places are dirtier and complained about more.** Footfall vs complaints correlation is **+0.50**; the three busiest locations (Railway Station ≈ 962, Bus Stand ≈ 728, Market ≈ 695 average footfall) are exactly the three least clean, so cleaning frequency should scale with footfall.
4. **Waste level tracks cleanliness closely.** Average cleanliness is 4.45 where waste is `high`, 6.19 where `medium`, and 7.64 where `low` — waste collection is a good early-warning indicator.
5. **Water availability result is counter-intuitive and should not be over-read.** Facilities without water average 7.00 vs 6.22 with water in this small sample; this is most likely confounding (which locations lack water) rather than water making places dirtier, and needs more data before acting on it.

## Challenges Faced

- Invalid values (15, −2, −50, `"unknown"`) would silently distort averages if left in.
- Deciding whether to drop rows with missing values or fill them; dropping would lose inspections.
- Pandas `SettingWithCopyWarning` when modifying a filtered DataFrame.

## Solutions

- Out-of-range values are first converted to missing (NaN), then filled with the column median (numbers) or mode (categories), and every change is printed as a note so the cleaning is auditable: 62 raw rows → 60 cleaned rows, 2 duplicates removed, 7 invalid/missing values repaired.
- `.copy()` after de-duplication so later assignments are safe and warning-free.
- Charts saved as SVG (text) so they can be version-controlled and opened anywhere.

## Future Improvements

- Use a real inspection dataset instead of generated sample data.
- Track the same facility over time to measure whether cleaning actions improve scores.
- Add a dashboard (for example a simple web page) that refreshes charts from new data.
- Investigate the water-availability result with a larger, location-controlled sample.
