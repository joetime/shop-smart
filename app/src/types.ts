export type GrocerySection =
  | 'Produce'
  | 'Dairy'
  | 'Meat & Seafood'
  | 'Bakery'
  | 'Frozen'
  | 'Pantry'
  | 'Beverages'
  | 'Snacks'
  | 'Condiments'
  | 'Breakfast'
  | 'Canned Goods'
  | 'Pasta & Grains'
  | 'International'
  | 'Health & Beauty'
  | 'Household'
  | 'Baby'
  | 'Pet'
  | 'Deli'
  | 'Other'

export interface GroceryItem {
  id: string
  label: string
  normalizedLabel: string
  section: GrocerySection
  confidence: number
  completed: boolean
  source: 'ocr' | 'manual'
}

export interface ChecklistState {
  items: GroceryItem[]
  imagePreview?: string
  lastUpdated?: string
}
