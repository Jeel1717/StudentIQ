"""
backend/main.py

FastAPI backend for StudentIQ.
Loads the pre-trained best_model.pkl pipeline from the project root and
exposes /health and /predict endpoints for the Next.js frontend.
"""

import os
from contextlib import asynccontextmanager
from pathlib import Path
from typing import Literal

import joblib
import pandas as pd
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, Field

# Resolve path to best_model.pkl in the project root
PROJECT_ROOT = Path(__file__).resolve().parent.parent
MODEL_PATH = PROJECT_ROOT / "best_model.pkl"

model_pipeline = None


def load_saved_model():
    """Load the pre-trained scikit-learn pipeline from disk."""
    if not MODEL_PATH.exists():
        raise FileNotFoundError(
            f"Trained model file not found at '{MODEL_PATH}'. "
            "Run train_model.py in the project root first."
        )
    return joblib.load(MODEL_PATH)


@asynccontextmanager
async def lifespan(app: FastAPI):
    """Load the ML pipeline once when the API server starts."""
    global model_pipeline
    try:
        model_pipeline = load_saved_model()
        print(f"Loaded model pipeline from '{MODEL_PATH}'.")
    except Exception as exc:
        print(f"[Error] Failed to load model pipeline: {exc}")
        model_pipeline = None
    yield


app = FastAPI(
    title="StudentIQ API",
    description="Academic performance prediction API powered by the trained StudentIQ ML pipeline.",
    version="1.0.0",
    lifespan=lifespan,
)

def get_allowed_origins() -> list[str]:
    """Build the list of allowed CORS origins from environment variables."""
    origins = [
        "http://localhost:3000",
        "http://127.0.0.1:3000",
    ]
    env_origins = os.getenv("ALLOWED_ORIGINS", "")
    frontend_url = os.getenv("FRONTEND_URL", "")

    for raw in [env_origins, frontend_url]:
        for item in raw.split(","):
            cleaned = item.strip().rstrip("/")
            if cleaned and cleaned not in origins:
                origins.append(cleaned)
    return origins


# Allow requests from local Next.js dev server and configured production origins
app.add_middleware(
    CORSMiddleware,
    allow_origins=get_allowed_origins(),
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


class StudentFeatures(BaseModel):
    """Exact 30 input features from data/student-mat.csv (excluding G1, G2, G3)."""

    school: Literal["GP", "MS"]
    sex: Literal["F", "M"]
    age: int = Field(..., ge=15, le=22)
    address: Literal["U", "R"]
    famsize: Literal["GT3", "LE3"]
    Pstatus: Literal["T", "A"]
    Medu: int = Field(..., ge=0, le=4)
    Fedu: int = Field(..., ge=0, le=4)
    Mjob: Literal["at_home", "health", "other", "services", "teacher"]
    Fjob: Literal["at_home", "health", "other", "services", "teacher"]
    reason: Literal["course", "home", "other", "reputation"]
    guardian: Literal["father", "mother", "other"]
    traveltime: int = Field(..., ge=1, le=4)
    studytime: int = Field(..., ge=1, le=4)
    failures: int = Field(..., ge=0, le=3)
    schoolsup: Literal["yes", "no"]
    famsup: Literal["yes", "no"]
    paid: Literal["yes", "no"]
    activities: Literal["yes", "no"]
    nursery: Literal["yes", "no"]
    higher: Literal["yes", "no"]
    internet: Literal["yes", "no"]
    romantic: Literal["yes", "no"]
    famrel: int = Field(..., ge=1, le=5)
    freetime: int = Field(..., ge=1, le=5)
    goout: int = Field(..., ge=1, le=5)
    Dalc: int = Field(..., ge=1, le=5)
    Walc: int = Field(..., ge=1, le=5)
    health: int = Field(..., ge=1, le=5)
    absences: int = Field(..., ge=0, le=75)


class PredictionResponse(BaseModel):
    predicted_g3: float
    scale: str = "0-20"
    model: str = "best_model.pkl"


@app.get("/health")
def health_check():
    """Confirm the backend service is running and report model status."""
    return {
        "status": "ok",
        "model_loaded": model_pipeline is not None,
    }


@app.post("/predict", response_model=PredictionResponse)
def predict_grade(features: StudentFeatures):
    """Predict final Mathematics grade (G3) on a 0–20 scale."""
    if model_pipeline is None:
        raise HTTPException(
            status_code=503,
            detail="Model pipeline is not loaded. Ensure best_model.pkl exists in the project root.",
        )

    try:
        input_df = pd.DataFrame([features.model_dump()])
        raw_prediction = float(model_pipeline.predict(input_df)[0])
        clamped_prediction = max(0.0, min(20.0, round(raw_prediction, 2)))

        return PredictionResponse(predicted_g3=clamped_prediction)
    except Exception as exc:
        raise HTTPException(
            status_code=500,
            detail=f"Prediction failed: {exc}",
        ) from exc
