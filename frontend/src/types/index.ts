export type ConfidenceLevel = 'high' | 'medium' | 'low';

export type GroceryCategory =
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
  | 'Other';

export interface GroceryItem {
  id: string;
  name: string;
  category: GroceryCategory;
  confidence: ConfidenceLevel;
  checked: boolean;
  original_text?: string;
}

export interface ScanResponse {
  success: boolean;
  items: GroceryItem[];
  message?: string;
}

export interface User {
  id: string;
  username: string;
}

export interface AuthState {
  user: User | null;
  token: string | null;
  isAuthenticated: boolean;
}

// Category metadata for display
export const CATEGORY_INFO: Record<GroceryCategory, { icon: string; color: string }> = {
  'Produce': { icon: '🥬', color: 'bg-green-100 text-green-800' },
  'Dairy': { icon: '🥛', color: 'bg-blue-100 text-blue-800' },
  'Meat & Seafood': { icon: '🥩', color: 'bg-red-100 text-red-800' },
  'Bakery': { icon: '🍞', color: 'bg-amber-100 text-amber-800' },
  'Frozen': { icon: '🧊', color: 'bg-cyan-100 text-cyan-800' },
  'Pantry': { icon: '🫙', color: 'bg-orange-100 text-orange-800' },
  'Beverages': { icon: '🥤', color: 'bg-purple-100 text-purple-800' },
  'Snacks': { icon: '🍿', color: 'bg-yellow-100 text-yellow-800' },
  'Condiments': { icon: '🧂', color: 'bg-lime-100 text-lime-800' },
  'Breakfast': { icon: '🥣', color: 'bg-orange-100 text-orange-800' },
  'Canned Goods': { icon: '🥫', color: 'bg-rose-100 text-rose-800' },
  'Pasta & Grains': { icon: '🍝', color: 'bg-yellow-100 text-yellow-800' },
  'International': { icon: '🌍', color: 'bg-indigo-100 text-indigo-800' },
  'Health & Beauty': { icon: '💊', color: 'bg-pink-100 text-pink-800' },
  'Household': { icon: '🧹', color: 'bg-slate-100 text-slate-800' },
  'Baby': { icon: '👶', color: 'bg-sky-100 text-sky-800' },
  'Pet': { icon: '🐾', color: 'bg-emerald-100 text-emerald-800' },
  'Deli': { icon: '🥪', color: 'bg-amber-100 text-amber-800' },
  'Other': { icon: '📦', color: 'bg-gray-100 text-gray-800' },
};

// Category order for display (roughly follows supermarket layout)
export const CATEGORY_ORDER: GroceryCategory[] = [
  'Produce',
  'Bakery',
  'Deli',
  'Meat & Seafood',
  'Dairy',
  'Frozen',
  'Pantry',
  'Canned Goods',
  'Pasta & Grains',
  'Breakfast',
  'Snacks',
  'Beverages',
  'Condiments',
  'International',
  'Health & Beauty',
  'Household',
  'Baby',
  'Pet',
  'Other',
];
