import { useEffect, useMemo, useState } from 'react'
import { UploadDropzone } from './components/UploadDropzone'
import { PredictionList } from './components/PredictionList'
import { classifyImage } from './lib/api'
import type { Prediction } from './types'

function App() {
  const [file, setFile] = useState<File | null>(null)
  const [previewUrl, setPreviewUrl] = useState<string | null>(null)
  const [predictions, setPredictions] = useState<Prediction[]>([])
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    if (!file) {
      setPreviewUrl(null)
      return
    }
    const objectUrl = URL.createObjectURL(file)
    setPreviewUrl(objectUrl)
    return () => URL.revokeObjectURL(objectUrl)
  }, [file])

  const isPredictDisabled = useMemo(() => !file || isLoading, [file, isLoading])

  const handlePredict = async () => {
    if (!file) return
    setIsLoading(true)
    setPredictions([])
    setError(null)
    try {
      const results = await classifyImage(file)
      setPredictions(results)
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Failed to classify image'
      setError(message)
    } finally {
      setIsLoading(false)
    }
  }

  const clearSelection = () => {
    setFile(null)
    setPredictions([])
    setError(null)
  }

  return (
    <main className="container">
      <header>
        <p className="eyebrow"><b>Computer Vision</b></p>
        <h1>Image Classifier</h1>
        <p className="subtitle">
          Upload a photo and get predictions from a MobileNetV2 model trained on ImageNet.
        </p>
      </header>

      <section className="panel">
        <div className="panel__header">
          <div>
            <h2>Upload image</h2>
            <p>Select a JPG, PNG, GIF, or WebP image (max ~5MB recommended).</p>
          </div>
          {file && (
            <button type="button" className="text-button" onClick={clearSelection} disabled={isLoading}>
              Clear
            </button>
          )}
        </div>
        <UploadDropzone onFileSelected={setFile} disabled={isLoading} previewUrl={previewUrl} />
        <div className="actions">
          <button className="button primary" disabled={isPredictDisabled} onClick={handlePredict}>
            {isLoading ? 'Running...' : 'Classify Image'}
          </button>
        </div>
        {error && <p className="error">{error}</p>}
      </section>

      <section className="panel">
        <PredictionList predictions={predictions} isLoading={isLoading} />
      </section>
    </main>
  )
}

export default App

