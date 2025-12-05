import { useState } from 'react';
import { GroceryItem, GroceryCategory, CATEGORY_INFO } from '../types';
import { GroceryItemComponent } from './GroceryItem';

interface CategorySectionProps {
  category: GroceryCategory;
  items: GroceryItem[];
  onToggleItem: (id: string) => void;
  onRemoveItem: (id: string) => void;
}

export function CategorySection({
  category,
  items,
  onToggleItem,
  onRemoveItem,
}: CategorySectionProps) {
  const [isCollapsed, setIsCollapsed] = useState(false);
  const categoryInfo = CATEGORY_INFO[category];
  const checkedCount = items.filter((item) => item.checked).length;
  const allChecked = checkedCount === items.length;

  return (
    <div className="bg-white rounded-xl shadow-sm overflow-hidden mb-3 fade-in">
      {/* Category Header */}
      <button
        onClick={() => setIsCollapsed(!isCollapsed)}
        className={`w-full flex items-center justify-between px-4 py-3 ${categoryInfo.color} transition-colors`}
      >
        <div className="flex items-center gap-2">
          <span className="text-xl">{categoryInfo.icon}</span>
          <span className="font-semibold">{category}</span>
          <span className="text-sm opacity-75">
            ({checkedCount}/{items.length})
          </span>
        </div>
        <div className="flex items-center gap-2">
          {allChecked && (
            <span className="text-xs bg-white/50 px-2 py-0.5 rounded-full">
              ✓ Done
            </span>
          )}
          <svg
            className={`w-5 h-5 transition-transform ${
              isCollapsed ? '' : 'rotate-180'
            }`}
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M19 9l-7 7-7-7"
            />
          </svg>
        </div>
      </button>

      {/* Items List */}
      {!isCollapsed && (
        <div className="divide-y divide-gray-100">
          {items.map((item) => (
            <GroceryItemComponent
              key={item.id}
              item={item}
              onToggle={onToggleItem}
              onRemove={onRemoveItem}
            />
          ))}
        </div>
      )}
    </div>
  );
}
