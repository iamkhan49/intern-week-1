"""Evaluation metrics implemented from scratch (no scikit-learn).

Definitions for the positive class (hygiene_risk = 1, high risk):
  accuracy  = correct predictions / all predictions
  precision = true positives / predicted positives  (of the facilities we
              flagged, how many really were high risk?)
  recall    = true positives / actual positives     (of the truly high-risk
              facilities, how many did we catch?)
  F1        = harmonic mean of precision and recall
"""


def confusion_matrix(y_true, y_pred):
    """Return [[TN, FP], [FN, TP]]."""
    tn = sum(1 for t, p in zip(y_true, y_pred) if t == 0 and p == 0)
    fp = sum(1 for t, p in zip(y_true, y_pred) if t == 0 and p == 1)
    fn = sum(1 for t, p in zip(y_true, y_pred) if t == 1 and p == 0)
    tp = sum(1 for t, p in zip(y_true, y_pred) if t == 1 and p == 1)
    return [[tn, fp], [fn, tp]]


def classification_metrics(y_true, y_pred):
    (tn, fp), (fn, tp) = confusion_matrix(y_true, y_pred)
    total = tn + fp + fn + tp
    accuracy = (tp + tn) / total if total else 0.0
    precision = tp / (tp + fp) if (tp + fp) else 0.0
    recall = tp / (tp + fn) if (tp + fn) else 0.0
    f1 = (
        2 * precision * recall / (precision + recall)
        if (precision + recall)
        else 0.0
    )
    return {
        "accuracy": round(accuracy, 4),
        "precision": round(precision, 4),
        "recall": round(recall, 4),
        "f1_score": round(f1, 4),
        "confusion_matrix": [[tn, fp], [fn, tp]],
    }
