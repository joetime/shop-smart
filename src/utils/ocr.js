import Tesseract from 'tesseract.js'

/**
 * Scans an image and extracts text using OCR
 * @param {File} imageFile - The image file to scan
 * @returns {Promise<Array<{text: string, confidence: number}>>}
 */
export async function extractTextFromImage(imageFile) {
  try {
    const { data } = await Tesseract.recognize(imageFile, 'eng', {
      logger: m => {
        // Log progress if needed
        if (m.status === 'recognizing text') {
          console.log(`Progress: ${Math.round(m.progress * 100)}%`)
        }
      }
    })

    // Extract lines of text (better for grocery lists which are often line-by-line)
    const lines = data.lines
      .filter(line => line.text.trim().length > 0)
      .map(line => ({
        text: line.text.trim(),
        confidence: Math.max(0, Math.min(1, line.confidence / 100)) // Convert to 0-1 scale, clamp values
      }))

    // If we have good line-level data, use it; otherwise fall back to words
    if (lines.length > 0 && lines.some(l => l.confidence > 0.3)) {
      return lines
    }

    // Fallback to words if lines didn't work well
    const words = data.words
      .filter(word => word.text.trim().length > 0 && word.confidence > 0)
      .map(word => ({
        text: word.text.trim(),
        confidence: Math.max(0, Math.min(1, word.confidence / 100)) // Convert to 0-1 scale, clamp values
      }))

    return words.length > 0 ? words : lines
  } catch (error) {
    console.error('OCR extraction failed:', error)
    throw new Error('Failed to extract text from image')
  }
}
