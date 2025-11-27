"""FastAPI application providing an image classification endpoint."""

from __future__ import annotations

from io import BytesIO

from fastapi import FastAPI, File, HTTPException, UploadFile
from fastapi.middleware.cors import CORSMiddleware
from PIL import Image, UnidentifiedImageError

from .classifier import predict
from .schemas import PredictionResponse

app = FastAPI(
    title="Image Classifier API",
    version="1.0.0",
    description="Simple API that classifies images using MobileNetV2.",
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.get("/health")
def healthcheck() -> dict:
    return {"status": "ok"}


@app.post("/api/predict", response_model=PredictionResponse)
async def classify_image(file: UploadFile = File(...)) -> PredictionResponse:
    if not file.content_type or not file.content_type.startswith("image/"):
        raise HTTPException(status_code=400, detail="The uploaded file is not an image.")

    contents = await file.read()
    try:
        image = Image.open(BytesIO(contents))
    except (UnidentifiedImageError, OSError) as exc:
        raise HTTPException(status_code=400, detail="Unable to read the image file.") from exc

    predictions = predict(image)
    return PredictionResponse(predictions=predictions)

