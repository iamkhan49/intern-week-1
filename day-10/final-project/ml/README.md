# ML note — hygiene risk (link to Day 4)

Day 4 built a machine-learning model to predict facility hygiene risk from
cleanliness, odour, waste, complaint, footfall and time-since-cleaning
features. This final project reuses that idea in the web app:

- `hygiene-risk.js` is a small, dependency-free JavaScript function with the
  same inputs/output as the Day 4 logic: weighted feature score (0–100) →
  `Low` / `Medium` / `High` label, plus human-readable reasons.
- The frontend (`../frontend/app.js`) contains the same function inline so
  the static site works standalone on GitHub Pages with only relative paths;
  keep the two copies in sync if the weights change.
- It is a transparent rule-based approximation of the trained model, not the
  trained model itself. A production version would serve the Day 4 model
  (e.g. a small Python API) and retrain it on real inspection/complaint data.

Quick check:
```bash
node -e "const {predictHygieneRisk}=require('./day-10/final-project/ml/hygiene-risk.js'); console.log(predictHygieneRisk({cleanliness:4.6,odor:3.8,waste:4.2,complaints:2,footfall:140,hoursSinceCleaning:26}))"
# -> High risk with reasons
```
