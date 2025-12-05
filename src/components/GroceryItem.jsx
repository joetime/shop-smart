import './GroceryItem.css'

function GroceryItem({ item, onToggle, onRemove }) {
  const getConfidenceClass = (confidence) => {
    if (confidence >= 0.8) return 'high'
    if (confidence >= 0.5) return 'medium'
    return 'low'
  }

  const confidenceClass = getConfidenceClass(item.confidence || 1.0)

  return (
    <div className={`grocery-item ${item.checked ? 'checked' : ''}`}>
      <button className="item-checkbox" onClick={onToggle}>
        <div className={`checkbox ${item.checked ? 'checked' : ''}`}>
          {item.checked && <span className="checkmark">✓</span>}
        </div>
      </button>
      <div className="item-content" onClick={onToggle}>
        <span className="item-text">{item.text}</span>
        <div className="item-meta">
          <span className={`confidence-badge ${confidenceClass}`}>
            {confidenceClass === 'high' && '✓ High'}
            {confidenceClass === 'medium' && '⚠ Medium'}
            {confidenceClass === 'low' && '⚠ Low'}
          </span>
        </div>
      </div>
      <button className="item-remove" onClick={onRemove} aria-label="Remove item">
        ×
      </button>
    </div>
  )
}

export default GroceryItem
