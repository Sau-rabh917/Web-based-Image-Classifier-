"""Utility module that encapsulates MobileNetV2 image classification logic."""

from __future__ import annotations

from functools import lru_cache
from typing import List

import numpy as np
from PIL import Image
import tensorflow as tf
from tensorflow.keras.applications.mobilenet_v2 import (
    MobileNetV2,
    decode_predictions,
    preprocess_input,
)

IMAGE_SIZE = (224, 224)


@lru_cache(maxsize=1)
def get_model() -> MobileNetV2:
    """Lazily load and cache the MobileNetV2 model with ImageNet weights."""
    return MobileNetV2(weights="imagenet")


def prepare_image(image: Image.Image) -> np.ndarray:
    """Resize and normalize raw image bytes for MobileNetV2 inference."""
    image = image.convert("RGB").resize(IMAGE_SIZE)
    array = tf.keras.preprocessing.image.img_to_array(image)
    array = np.expand_dims(array, axis=0)
    return preprocess_input(array)


def predict(image: Image.Image, top_k: int = 3) -> List[dict]:
    """Run inference on the provided image and return top_k predictions."""
    model = get_model()
    processed = prepare_image(image)
    predictions = model.predict(processed)
    decoded = decode_predictions(predictions, top=top_k)[0]
    return [
        {
            "label": class_id,
            "description": class_name.replace("_", " ").title(),
            "confidence": float(score),
        }
        for class_id, class_name, score in decoded
    ]

