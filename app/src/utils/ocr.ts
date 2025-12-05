import Tesseract, { type RecognizeResult } from 'tesseract.js'
import type { GroceryItem } from '../types'
import { categorizeLabel } from './categorize'

const clampConfidence = (value: number) => Math.max(0, Math.min(100, Math.round(value)))

const cleanText = (text: string) => text.replace(/[^\w\s&'/-]/g, ' ').replace(/\s+/g, ' ').trim()

const dedupe = (items: GroceryItem[]) => {
  const seen = new Set<string>()
  return items.filter((item) => {
    const key = item.normalizedLabel
    if (seen.has(key)) return false
    seen.add(key)
    return true
  })
}

type OcrNode = {
  text?: string
  confidence?: number
}

const itemsFromResult = (result: RecognizeResult): GroceryItem[] => {
  const candidates: GroceryItem[] = []

  const data = result.data as typeof result.data & {
    lines?: OcrNode[]
    words?: OcrNode[]
  }

  const nodes = data.lines?.length ? data.lines : data.words

  for (const line of nodes ?? []) {
    const text = cleanText(line?.text ?? '')
    if (!text) continue
    const normalizedLabel = text.toLowerCase()
    const confidence = clampConfidence(line.confidence ?? 0)
    candidates.push({
      id: crypto.randomUUID(),
      label: text,
      normalizedLabel,
      confidence,
      section: categorizeLabel(text),
      completed: false,
      source: 'ocr',
    })
  }

  if (!candidates.length && result.data.text) {
    return result.data.text
      .split(/\n+/)
      .map((raw) => cleanText(raw))
      .filter(Boolean)
      .map((label) => ({
        id: crypto.randomUUID(),
        label,
        normalizedLabel: label.toLowerCase(),
        confidence: 60,
        section: categorizeLabel(label),
        completed: false,
        source: 'ocr',
      }))
  }

  return dedupe(candidates)
}

export interface ScanOptions {
  onProgress?: (progress: number, status?: string) => void
}

export const scanImageToItems = async (file: File, options?: ScanOptions) => {
  const result = await Tesseract.recognize(file, 'eng', {
    logger: (message) => {
      if (message.status === 'recognizing text') {
        options?.onProgress?.(message.progress ?? 0, message.status)
      }
    },
  })

  return itemsFromResult(result)
}
