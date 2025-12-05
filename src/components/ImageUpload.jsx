import { useRef, useState } from 'react'
import './ImageUpload.css'

function ImageUpload({ onUpload, isScanning }) {
  const fileInputRef = useRef(null)
  const [dragActive, setDragActive] = useState(false)

  const handleFileSelect = async (file) => {
    if (!file || !file.type.startsWith('image/')) {
      alert('Please select a valid image file')
      return
    }
    onUpload(file)
  }

  const handleClick = () => {
    fileInputRef.current?.click()
  }

  const handleFileInputChange = (e) => {
    const file = e.target.files?.[0]
    if (file) {
      handleFileSelect(file)
    }
  }

  const handleCameraClick = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ 
        video: { facingMode: 'environment' } 
      })
      // For simplicity, we'll use file input with capture attribute
      // In a production app, you'd implement a camera preview
      fileInputRef.current?.setAttribute('capture', 'environment')
      fileInputRef.current?.click()
      fileInputRef.current?.removeAttribute('capture')
    } catch (error) {
      console.error('Camera access denied:', error)
      // Fallback to regular file input
      fileInputRef.current?.click()
    }
  }

  const handleDrag = (e) => {
    e.preventDefault()
    e.stopPropagation()
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setDragActive(true)
    } else if (e.type === 'dragleave') {
      setDragActive(false)
    }
  }

  const handleDrop = (e) => {
    e.preventDefault()
    e.stopPropagation()
    setDragActive(false)
    const file = e.dataTransfer?.files?.[0]
    if (file) {
      handleFileSelect(file)
    }
  }

  return (
    <div className="upload-section">
      <div
        className={`upload-area ${dragActive ? 'drag-active' : ''} ${isScanning ? 'scanning' : ''}`}
        onDragEnter={handleDrag}
        onDragLeave={handleDrag}
        onDragOver={handleDrag}
        onDrop={handleDrop}
        onClick={handleClick}
      >
        <input
          ref={fileInputRef}
          type="file"
          accept="image/*"
          onChange={handleFileInputChange}
          className="file-input"
          disabled={isScanning}
        />
        {isScanning ? (
          <div className="scanning-content">
            <div className="spinner"></div>
            <p>Scanning your list...</p>
          </div>
        ) : (
          <>
            <div className="upload-icon">📷</div>
            <h2 className="upload-title">Upload Grocery List</h2>
            <p className="upload-subtitle">Take a photo or select an image</p>
            <div className="upload-buttons">
              <button
                className="upload-button camera-button"
                onClick={(e) => {
                  e.stopPropagation()
                  handleCameraClick()
                }}
              >
                📸 Camera
              </button>
              <button
                className="upload-button file-button"
                onClick={(e) => {
                  e.stopPropagation()
                  handleClick()
                }}
              >
                📁 Choose File
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  )
}

export default ImageUpload
