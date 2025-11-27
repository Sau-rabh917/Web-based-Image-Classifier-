import type { Prediction } from '../types'

const DEFAULT_API_BASE_URL = 'http://127.0.0.1:8000'
const API_BASE_URL = import.meta.env.VITE_API_BASE_URL ?? DEFAULT_API_BASE_URL

export async function classifyImage(file: File): Promise<Prediction[]> {
  const formData = new FormData()
  formData.append('file', file)

  const response = await fetch(`${API_BASE_URL}/api/predict`, {
    method: 'POST',
    body: formData,
  })

  if (!response.ok) {
    const detail = await response.text()
    throw new Error(detail || 'Prediction request failed')
  }

  const data = (await response.json()) as { predictions: Prediction[] }
  return data.predictions
}

