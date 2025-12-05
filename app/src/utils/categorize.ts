import { GROCERY_SECTIONS, SECTION_KEYWORDS } from '../constants/categories'
import type { GrocerySection } from '../types'

const DEFAULT_SECTION: GrocerySection = 'Other'

const keywordCache: Array<[GrocerySection, string[]]> = Object.entries(SECTION_KEYWORDS).map(
  ([section, words]) => [section as GrocerySection, words.map((word) => word.toLowerCase())],
)

export const categorizeLabel = (label: string): GrocerySection => {
  const normalized = label.toLowerCase()
  for (const [section, keywords] of keywordCache) {
    if (section === DEFAULT_SECTION) continue
    if (keywords.some((keyword) => keyword && normalized.includes(keyword))) {
      return section
    }
  }
  // check for section name itself in label (e.g., "produce")
  for (const section of GROCERY_SECTIONS) {
    if (normalized.includes(section.toLowerCase())) {
      return section
    }
  }
  return DEFAULT_SECTION
}

export const sectionSortOrder = (sectionA: GrocerySection, sectionB: GrocerySection) => {
  return GROCERY_SECTIONS.indexOf(sectionA) - GROCERY_SECTIONS.indexOf(sectionB)
}
