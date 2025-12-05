import { useMemo } from 'react'
import GrocerySection from './GrocerySection'
import './GroceryList.css'

const GROCERY_CATEGORIES = [
  'Produce',
  'Dairy',
  'Meat & Seafood',
  'Bakery',
  'Frozen',
  'Pantry',
  'Beverages',
  'Snacks',
  'Condiments',
  'Breakfast',
  'Canned Goods',
  'Pasta & Grains',
  'International',
  'Health & Beauty',
  'Household',
  'Baby',
  'Pet',
  'Deli',
  'Other'
]

function GroceryList({ items, onToggleItem, onRemoveItem }) {
  const groupedItems = useMemo(() => {
    const grouped = {}
    GROCERY_CATEGORIES.forEach(category => {
      grouped[category] = []
    })

    items.forEach(item => {
      const category = item.category || 'Other'
      if (!grouped[category]) {
        grouped[category] = []
      }
      grouped[category].push(item)
    })

    // Remove empty categories
    return Object.fromEntries(
      Object.entries(grouped).filter(([_, items]) => items.length > 0)
    )
  }, [items])

  const totalItems = items.length
  const checkedItems = items.filter(item => item.checked).length

  return (
    <div className="grocery-list-container">
      {totalItems > 0 && (
        <div className="list-summary">
          <span className="summary-text">
            {checkedItems} of {totalItems} items
          </span>
          {checkedItems === totalItems && totalItems > 0 && (
            <span className="complete-badge">✓ Complete!</span>
          )}
        </div>
      )}
      <div className="grocery-sections">
        {Object.entries(groupedItems).map(([category, categoryItems]) => (
          <GrocerySection
            key={category}
            category={category}
            items={categoryItems}
            onToggleItem={onToggleItem}
            onRemoveItem={onRemoveItem}
          />
        ))}
      </div>
    </div>
  )
}

export default GroceryList
