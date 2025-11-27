# Image Classifier AI Project

A full-stack demo that exposes a TensorFlow-powered image classifier over a FastAPI backend with a React (Vite) frontend. The backend loads a pre-trained MobileNetV2 model (ImageNet weights) to classify uploaded images, while the frontend lets users drag & drop a photo and view the top predictions.

## Project Structure

- `backend/` – FastAPI app (`uvicorn` server) with TensorFlow MobileNetV2 inference.
- `frontend/` – React + Vite single-page app for uploading images and showing predictions.

## Prerequisites

- Python 3.11+
- Node.js 18+ and npm

## Quick Start (one command)

1. Install dependencies from the project root (this also installs the frontend packages automatically):

   ```bash
   npm install
   ```

2. Run both backend (FastAPI) and frontend (Vite) simultaneously:

   ```bash
   npm run dev
   ```

   - The script ensures Python requirements are installed before launching `uvicorn`.
   - The first backend boot downloads the MobileNetV2 weights (~14 MB).
   - Vite will print the local URL (usually `http://127.0.0.1:5173`); open it in the browser to use the app.

Set `VITE_API_BASE_URL` in `frontend/.env` if the backend runs on a different origin (defaults to `http://127.0.0.1:8000`).

## Usage

1. Run `npm run dev` and wait for both logs (`uvicorn` + `vite`) to show “running”.
2. Open the Vite URL, drag an image into the drop zone (PNG/JPEG/GIF/WebP), and click **Classify Image**.
3. The UI shows the top three predictions with confidence percentages.

## Testing the API Without the UI

```bash
curl -X POST http://127.0.0.1:8000/api/predict \
  -H "accept: application/json" \
  -F "file=@path/to/your/image.jpg"
```

## Production Notes

- Add authentication/rate limiting before exposing publicly.
- Consider caching predictions for repeated images.
- TensorFlow can be heavy; for constrained environments use `onnxruntime` with a smaller ONNX model.
- Enable HTTPS and tightened CORS settings before deployment.

