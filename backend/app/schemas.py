"""Pydantic schemas for request and response payloads."""

from __future__ import annotations

from pydantic import BaseModel, Field


class Prediction(BaseModel):
    label: str = Field(..., description="Model class identifier, e.g. 'n02124075'.")
    description: str = Field(..., description="Human readable class description.")
    confidence: float = Field(..., ge=0.0, le=1.0, description="Confidence score.")


class PredictionResponse(BaseModel):
    predictions: list[Prediction]

