"""Two classifiers implemented from scratch with NumPy.

scikit-learn was not available in this environment, so instead of importing
ready-made models this module implements:
  1. LogisticRegressionGD - logistic regression trained by gradient descent
     on the log-loss (binary cross-entropy).
  2. DecisionTreeClassifier - a small CART-style decision tree that picks
     the split with the lowest weighted Gini impurity at each node.

Writing them from scratch shows what the library does internally: a model
is just parameters (weights / split rules) fitted to minimise an error.
"""

import numpy as np


def sigmoid(z):
    return 1 / (1 + np.exp(-z))


class LogisticRegressionGD:
    """Logistic regression: P(risk=1) = sigmoid(X . weights + bias)."""

    def __init__(self, learning_rate=0.1, epochs=1000):
        self.learning_rate = learning_rate
        self.epochs = epochs
        self.weights = None
        self.bias = 0.0
        self.loss_history = []

    def fit(self, x, y):
        samples, features = x.shape
        self.weights = np.zeros(features)
        self.bias = 0.0
        for _ in range(self.epochs):
            probabilities = sigmoid(x @ self.weights + self.bias)
            error = probabilities - y
            gradient_w = (x.T @ error) / samples
            gradient_b = error.mean()
            self.weights -= self.learning_rate * gradient_w
            self.bias -= self.learning_rate * gradient_b
            clipped = np.clip(probabilities, 1e-9, 1 - 1e-9)
            loss = -np.mean(y * np.log(clipped) + (1 - y) * np.log(1 - clipped))
            self.loss_history.append(float(loss))
        return self

    def predict_proba(self, x):
        return sigmoid(x @ self.weights + self.bias)

    def predict(self, x, threshold=0.5):
        return (self.predict_proba(x) >= threshold).astype(int)


class _Node:
    __slots__ = ("feature", "threshold", "left", "right", "prediction")

    def __init__(self, prediction):
        self.feature = None
        self.threshold = None
        self.left = None
        self.right = None
        self.prediction = prediction


class DecisionTreeClassifier:
    """Decision tree using Gini impurity, limited depth to avoid overfitting."""

    def __init__(self, max_depth=4, min_samples_split=10):
        self.max_depth = max_depth
        self.min_samples_split = min_samples_split
        self.root = None

    @staticmethod
    def _gini(y):
        if len(y) == 0:
            return 0.0
        p = y.mean()
        return 2 * p * (1 - p)

    def _best_split(self, x, y):
        best = (None, None, float("inf"))  # feature, threshold, weighted gini
        for feature in range(x.shape[1]):
            values = np.unique(x[:, feature])
            if len(values) < 2:
                continue
            thresholds = (values[:-1] + values[1:]) / 2
            # Try at most 20 evenly spaced thresholds to keep training fast.
            if len(thresholds) > 20:
                thresholds = np.quantile(thresholds, np.linspace(0, 1, 20))
            for threshold in thresholds:
                left = x[:, feature] <= threshold
                if left.sum() == 0 or left.sum() == len(y):
                    continue
                weighted = (
                    left.mean() * self._gini(y[left])
                    + (~left).mean() * self._gini(y[~left])
                )
                if weighted < best[2]:
                    best = (feature, float(threshold), float(weighted))
        return best

    def _build(self, x, y, depth):
        node = _Node(prediction=int(round(y.mean())))
        if (
            depth >= self.max_depth
            or len(y) < self.min_samples_split
            or len(np.unique(y)) == 1
        ):
            return node
        feature, threshold, _ = self._best_split(x, y)
        if feature is None:
            return node
        left_mask = x[:, feature] <= threshold
        node.feature, node.threshold = feature, threshold
        node.left = self._build(x[left_mask], y[left_mask], depth + 1)
        node.right = self._build(x[~left_mask], y[~left_mask], depth + 1)
        return node

    def fit(self, x, y):
        self.root = self._build(x, y, depth=0)
        return self

    def _predict_one(self, row):
        node = self.root
        while node.feature is not None:
            node = node.left if row[node.feature] <= node.threshold else node.right
        return node.prediction

    def predict(self, x):
        return np.array([self._predict_one(row) for row in x])
