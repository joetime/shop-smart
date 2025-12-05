import { GroceryItem, GroceryCategory, CATEGORY_ORDER } from '../types';
import { CategorySection } from './CategorySection';

interface GroceryListProps {
  groupedItems: Record<GroceryCategory, GroceryItem[]>;
  onToggleItem: (id: string) => void;
  onRemoveItem: (id: string) => void;
  onClearAll: () => void;
  onClearChecked: () => void;
  stats: {
    total: number;
    checked: number;
    unchecked: number;
  };
}

export function GroceryList({
  groupedItems,
  onToggleItem,
  onRemoveItem,
  onClearAll,
  onClearChecked,
  stats,
}: GroceryListProps) {
  const categories = CATEGORY_ORDER.filter(
    (category) => groupedItems[category]?.length > 0
  );

  if (stats.total === 0) {
    return null;
  }

  return (
    <div className="px-4 pb-24">
      {/* Progress Bar */}
      <div className="bg-white rounded-xl shadow-sm p-4 mb-4">
        <div className="flex items-center justify-between mb-2">
          <span className="text-sm font-medium text-gray-700">
            Shopping Progress
          </span>
          <span className="text-sm text-gray-500">
            {stats.checked} of {stats.total} items
          </span>
        </div>
        <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
          <div
            className="h-full bg-primary-600 transition-all duration-300"
            style={{
              width: `${(stats.checked / stats.total) * 100}%`,
            }}
          />
        </div>
        {stats.checked === stats.total && stats.total > 0 && (
          <p className="text-center text-primary-600 font-medium mt-2">
            🎉 Shopping complete!
          </p>
        )}
      </div>

      {/* Category Sections */}
      {categories.map((category) => (
        <CategorySection
          key={category}
          category={category}
          items={groupedItems[category]}
          onToggleItem={onToggleItem}
          onRemoveItem={onRemoveItem}
        />
      ))}

      {/* Action Buttons */}
      <div className="flex gap-3 mt-4">
        {stats.checked > 0 && (
          <button
            onClick={onClearChecked}
            className="flex-1 py-3 px-4 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-xl font-medium transition-colors"
          >
            Clear Checked ({stats.checked})
          </button>
        )}
        <button
          onClick={onClearAll}
          className="flex-1 py-3 px-4 bg-red-50 hover:bg-red-100 text-red-600 rounded-xl font-medium transition-colors"
        >
          Clear All
        </button>
      </div>
    </div>
  );
}
