import { GroceryItem as GroceryItemType } from '../types';
import { ConfidenceIndicator } from './ConfidenceIndicator';

interface GroceryItemProps {
  item: GroceryItemType;
  onToggle: (id: string) => void;
  onRemove: (id: string) => void;
}

export function GroceryItemComponent({ item, onToggle, onRemove }: GroceryItemProps) {
  return (
    <div
      className={`flex items-center gap-3 py-3 px-4 bg-white border-b border-gray-100 last:border-b-0 transition-all active:bg-gray-50 ${
        item.checked ? 'opacity-60' : ''
      }`}
    >
      {/* Checkbox */}
      <button
        onClick={() => onToggle(item.id)}
        className={`flex-shrink-0 w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all checkbox-transition ${
          item.checked
            ? 'bg-primary-600 border-primary-600'
            : 'border-gray-300 hover:border-primary-400'
        }`}
      >
        {item.checked && (
          <svg
            className="w-4 h-4 text-white"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={3}
              d="M5 13l4 4L19 7"
            />
          </svg>
        )}
      </button>

      {/* Item name */}
      <div className="flex-1 min-w-0" onClick={() => onToggle(item.id)}>
        <span
          className={`block text-base transition-all ${
            item.checked ? 'checked-item' : 'text-gray-800'
          }`}
        >
          {item.name}
        </span>
        {item.original_text && item.original_text !== item.name && (
          <span className="text-xs text-gray-400 truncate block">
            Original: {item.original_text}
          </span>
        )}
      </div>

      {/* Confidence indicator */}
      <ConfidenceIndicator level={item.confidence} />

      {/* Remove button */}
      <button
        onClick={() => onRemove(item.id)}
        className="flex-shrink-0 w-8 h-8 flex items-center justify-center text-gray-400 hover:text-red-500 transition-colors"
      >
        <svg
          className="w-5 h-5"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M6 18L18 6M6 6l12 12"
          />
        </svg>
      </button>
    </div>
  );
}
