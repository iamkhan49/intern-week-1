"""Run the whole Day 3 pipeline in order: generate -> clean -> analyse -> chart.

Run from the repository root:
    python3 day-03/run_all.py
"""

import subprocess
import sys
from pathlib import Path

BASE_DIR = Path(__file__).resolve().parent
STEPS = [
    BASE_DIR / "dataset" / "generate_dataset.py",
    BASE_DIR / "data-cleaning" / "clean_data.py",
    BASE_DIR / "analysis" / "analyze_data.py",
    BASE_DIR / "visualizations" / "make_charts.py",
]


def main():
    for step in STEPS:
        print(f"\n=== {step.relative_to(BASE_DIR)} ===")
        subprocess.run([sys.executable, str(step)], check=True)


if __name__ == "__main__":
    main()
