import type { Prediction } from '../types'

type PredictionListProps = {
  predictions: Prediction[]
  isLoading: boolean
}

export function PredictionList({ predictions, isLoading }: PredictionListProps) {
  if (isLoading) {
    return (
      <div className="card">
        <p>Running inference...</p>
      </div>
    )
  }

  if (!predictions.length) {
    return (
      <div className="card">
        <p>No predictions yet. Upload an image to get started.</p>
      </div>
    )
  }

  return (
    <div className="card">
      <h3>Top predictions</h3>
      <ul className="prediction-list">
        {predictions.map((prediction) => (
          <li key={prediction.label} className="prediction-list__item">
            <div>
              <p className="prediction-list__label">{prediction.description}</p>
              <p className="prediction-list__subtext">{prediction.label}</p>
            </div>
            <span className="prediction-list__score">
              {(prediction.confidence * 100).toFixed(1)}%
            </span>
          </li>
        ))}
      </ul>
    </div>
  )
}

