import GroceryItem from './GroceryItem'
import './GrocerySection.css'

function GrocerySection({ category, items, onToggleItem, onRemoveItem }) {
  const checkedCount = items.filter(item => item.checked).length
  const totalCount = items.length

  return (
    <div className="grocery-section">
      <div className="section-header">
        <h2 className="section-title">{category}</h2>
        <span className="section-count">
          {checkedCount}/{totalCount}
        </span>
      </div>
      <div className="section-items">
        {items.map(item => (
          <GroceryItem
            key={item.id}
            item={item}
            onToggle={() => onToggleItem(item.id)}
            onRemove={() => onRemoveItem(item.id)}
          />
        ))}
      </div>
    </div>
  )
}

export default GrocerySection
