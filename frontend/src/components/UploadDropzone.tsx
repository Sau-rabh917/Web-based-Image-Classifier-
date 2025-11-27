import { useCallback, useRef, useState } from 'react'

type UploadDropzoneProps = {
  onFileSelected: (file: File | null) => void
  disabled?: boolean
  previewUrl?: string | null
}

const ACCEPTED_TYPES = ['image/jpeg', 'image/png', 'image/webp', 'image/gif']

export function UploadDropzone({ onFileSelected, disabled, previewUrl }: UploadDropzoneProps) {
  const inputRef = useRef<HTMLInputElement | null>(null)
  const [isDragging, setIsDragging] = useState(false)

  const handleFiles = useCallback(
    (files: FileList | null) => {
      if (!files || !files[0]) {
        onFileSelected(null)
        return
      }
      const file = files[0]
      if (!ACCEPTED_TYPES.includes(file.type)) {
        alert('Please upload a JPEG, PNG, GIF, or WebP image.')
        return
      }
      onFileSelected(file)
    },
    [onFileSelected],
  )

  const onDrop = useCallback(
    (event: React.DragEvent<HTMLLabelElement>) => {
      event.preventDefault()
      setIsDragging(false)
      if (disabled) return
      handleFiles(event.dataTransfer.files)
    },
    [disabled, handleFiles],
  )

  const onDragOver = useCallback((event: React.DragEvent<HTMLLabelElement>) => {
    event.preventDefault()
    setIsDragging(true)
  }, [])

  const onDragLeave = useCallback((event: React.DragEvent<HTMLLabelElement>) => {
    event.preventDefault()
    setIsDragging(false)
  }, [])

  const openFilePicker = () => inputRef.current?.click()

  return (
    <label
      className={`dropzone ${isDragging ? 'dragging' : ''}`}
      onDragOver={onDragOver}
      onDragLeave={onDragLeave}
      onDrop={onDrop}
    >
      <input
        ref={inputRef}
        type="file"
        accept={ACCEPTED_TYPES.join(',')}
        hidden
        disabled={disabled}
        onChange={(event) => handleFiles(event.target.files)}
      />
      <div className="dropzone__content">
        {previewUrl ? (
          <img src={previewUrl} alt="Preview" className="dropzone__preview" />
        ) : (
          <>
            <p className="dropzone__title">Drag & drop an image</p>
            <p className="dropzone__subtitle">Or click to choose a file</p>
            <button className="button" type="button" disabled={disabled} onClick={openFilePicker}>
              Browse files
            </button>
          </>
        )}
      </div>
    </label>
  )
}

