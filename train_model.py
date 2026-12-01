"""
train_model.py

Trains and compares Linear Regression and Decision Tree Regressor models
on the Student Performance dataset (data/student-mat.csv) to predict final
Mathematics grades (G3) without using prior exam grades (G1, G2).
"""

import os
import sys
import joblib
import numpy as np
import pandas as pd

from sklearn.compose import ColumnTransformer
from sklearn.impute import SimpleImputer
from sklearn.linear_model import LinearRegression
from sklearn.metrics import (
    mean_absolute_error,
    mean_squared_error,
    r2_score,
)
from sklearn.model_selection import train_test_split
from sklearn.pipeline import Pipeline
from sklearn.preprocessing import OneHotEncoder, StandardScaler
from sklearn.tree import DecisionTreeRegressor


# Configuration constants
DATA_PATH = os.path.join("data", "student-mat.csv")
TARGET_COLUMN = "G3"
EXCLUDED_COLUMNS = ["G1", "G2"]
TEST_SIZE = 0.2
RANDOM_STATE = 42

LINEAR_MODEL_PATH = "linear_regression_model.pkl"
DECISION_TREE_MODEL_PATH = "decision_tree_model.pkl"
BEST_MODEL_PATH = "best_model.pkl"


def load_dataset(file_path: str) -> pd.DataFrame:
    """Load the CSV dataset using semicolon separator with friendly error handling."""
    if not os.path.exists(file_path):
        raise FileNotFoundError(
            f"Dataset file not found at '{file_path}'. "
            "Please ensure 'data/student-mat.csv' exists in the project directory."
        )

    df = pd.read_csv(file_path, sep=";")
    if df.empty:
        raise ValueError(f"The dataset at '{file_path}' is empty.")

    required_cols = set(EXCLUDED_COLUMNS + [TARGET_COLUMN])
    missing_cols = required_cols - set(df.columns)
    if missing_cols:
        raise ValueError(
            f"Dataset is missing required columns: {sorted(missing_cols)}. "
            "Check that the CSV uses ';' as its separator."
        )

    return df


def build_preprocessor(X: pd.DataFrame) -> ColumnTransformer:
    """Create a ColumnTransformer for numerical and categorical features."""
    categorical_features = X.select_dtypes(include=["object", "category", "string"]).columns.tolist()
    numerical_features = X.select_dtypes(include=["number", "bool"]).columns.tolist()

    numerical_transformer = Pipeline(
        steps=[
            ("imputer", SimpleImputer(strategy="median")),
            ("scaler", StandardScaler()),
        ]
    )

    categorical_transformer = Pipeline(
        steps=[
            ("imputer", SimpleImputer(strategy="most_frequent")),
            ("encoder", OneHotEncoder(handle_unknown="ignore")),
        ]
    )

    preprocessor = ColumnTransformer(
        transformers=[
            ("num", numerical_transformer, numerical_features),
            ("cat", categorical_transformer, categorical_features),
        ]
    )
    return preprocessor


def evaluate_model(y_true: pd.Series, y_pred: np.ndarray) -> dict[str, float]:
    """Calculate regression evaluation metrics from actual predictions."""
    mae = float(mean_absolute_error(y_true, y_pred))
    mse = float(mean_squared_error(y_true, y_pred))
    rmse = float(np.sqrt(mse))
    r2 = float(r2_score(y_true, y_pred))
    return {
        "MAE": mae,
        "MSE": mse,
        "RMSE": rmse,
        "R2": r2,
    }


def print_comparison_table(results: dict[str, dict[str, float]]) -> None:
    """Print a clean formatted comparison of model evaluation metrics."""
    print("\n" + "=" * 66)
    print("MODEL PERFORMANCE COMPARISON (Test Set)")
    print("=" * 66)
    print(f"{'Model':<25} {'MAE':>9} {'MSE':>9} {'RMSE':>9} {'R²':>10}")
    print("-" * 66)
    for model_name, metrics in results.items():
        print(
            f"{model_name:<25} "
            f"{metrics['MAE']:>9.4f} "
            f"{metrics['MSE']:>9.4f} "
            f"{metrics['RMSE']:>9.4f} "
            f"{metrics['R2']:>10.4f}"
        )
    print("=" * 66)


def main() -> int:
    try:
        # 1. Load dataset
        print(f"Loading dataset from '{DATA_PATH}'...")
        df = load_dataset(DATA_PATH)
        print(f"Loaded {df.shape[0]} records and {df.shape[1]} columns.")

        # 2. Separate target (G3) and features (excluding G1 and G2)
        y = df[TARGET_COLUMN]
        X = df.drop(columns=[TARGET_COLUMN] + EXCLUDED_COLUMNS)
        print(
            f"Target variable: '{TARGET_COLUMN}' | "
            f"Input features: {X.shape[1]} (excluded {EXCLUDED_COLUMNS})"
        )

        # 3. Split data into 80% training and 20% testing
        X_train, X_test, y_train, y_test = train_test_split(
            X, y, test_size=TEST_SIZE, random_state=RANDOM_STATE
        )
        print(f"Training samples: {len(X_train)} | Testing samples: {len(X_test)}")

        # 4. Build preprocessing + model pipelines
        models = {
            "Linear Regression": (
                Pipeline(
                    steps=[
                        ("preprocessor", build_preprocessor(X)),
                        ("regressor", LinearRegression()),
                    ]
                ),
                LINEAR_MODEL_PATH,
            ),
            "Decision Tree Regressor": (
                Pipeline(
                    steps=[
                        ("preprocessor", build_preprocessor(X)),
                        ("regressor", DecisionTreeRegressor(random_state=RANDOM_STATE)),
                    ]
                ),
                DECISION_TREE_MODEL_PATH,
            ),
        }

        # 5. Train, evaluate, and save both pipelines
        results: dict[str, dict[str, float]] = {}
        trained_pipelines: dict[str, Pipeline] = {}

        for name, (pipeline, save_path) in models.items():
            print(f"\nTraining {name}...")
            pipeline.fit(X_train, y_train)
            predictions = pipeline.predict(X_test)

            results[name] = evaluate_model(y_test, predictions)
            trained_pipelines[name] = pipeline

            joblib.dump(pipeline, save_path)
            print(f"Saved {name} pipeline to '{save_path}'.")

        # 6. Print comparison
        print_comparison_table(results)

        # 7. Select and save the best-performing model (highest R², tie-break by lowest RMSE)
        best_model_name = max(
            results.keys(),
            key=lambda name: (results[name]["R2"], -results[name]["RMSE"]),
        )
        best_pipeline = trained_pipelines[best_model_name]
        joblib.dump(best_pipeline, BEST_MODEL_PATH)

        print(
            f"\nBest performing model: {best_model_name} "
            f"(R² = {results[best_model_name]['R2']:.4f}, "
            f"RMSE = {results[best_model_name]['RMSE']:.4f})"
        )
        print(f"Saved best model pipeline to '{BEST_MODEL_PATH}'.")
        return 0

    except FileNotFoundError as exc:
        print(f"[Error] {exc}", file=sys.stderr)
        return 1
    except ValueError as exc:
        print(f"[Data Error] {exc}", file=sys.stderr)
        return 1
    except Exception as exc:
        print(f"[Unexpected Error] Training failed: {exc}", file=sys.stderr)
        return 1


if __name__ == "__main__":
    sys.exit(main())
