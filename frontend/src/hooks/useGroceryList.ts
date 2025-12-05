import { useState, useEffect, useCallback } from 'react';
import { GroceryItem, GroceryCategory, CATEGORY_ORDER } from '../types';
import { saveGroceryList, loadGroceryList, clearGroceryList } from '../services/storage';

export function useGroceryList() {
  const [items, setItems] = useState<GroceryItem[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  // Load items from localStorage on mount
  useEffect(() => {
    const savedItems = loadGroceryList();
    setItems(savedItems);
    setIsLoading(false);
  }, []);

  // Save items to localStorage whenever they change
  useEffect(() => {
    if (!isLoading) {
      saveGroceryList(items);
    }
  }, [items, isLoading]);

  // Add new items (merge with existing)
  const addItems = useCallback((newItems: GroceryItem[]) => {
    setItems((prev) => {
      // Add new items to existing list
      return [...prev, ...newItems];
    });
  }, []);

  // Replace all items
  const setAllItems = useCallback((newItems: GroceryItem[]) => {
    setItems(newItems);
  }, []);

  // Toggle item checked status
  const toggleItem = useCallback((itemId: string) => {
    setItems((prev) =>
      prev.map((item) =>
        item.id === itemId ? { ...item, checked: !item.checked } : item
      )
    );
  }, []);

  // Remove a specific item
  const removeItem = useCallback((itemId: string) => {
    setItems((prev) => prev.filter((item) => item.id !== itemId));
  }, []);

  // Clear all items
  const clearAll = useCallback(() => {
    setItems([]);
    clearGroceryList();
  }, []);

  // Clear only checked items
  const clearChecked = useCallback(() => {
    setItems((prev) => prev.filter((item) => !item.checked));
  }, []);

  // Group items by category
  const groupedItems = CATEGORY_ORDER.reduce(
    (acc, category) => {
      const categoryItems = items.filter((item) => item.category === category);
      if (categoryItems.length > 0) {
        acc[category] = categoryItems;
      }
      return acc;
    },
    {} as Record<GroceryCategory, GroceryItem[]>
  );

  // Calculate stats
  const stats = {
    total: items.length,
    checked: items.filter((item) => item.checked).length,
    unchecked: items.filter((item) => !item.checked).length,
  };

  return {
    items,
    groupedItems,
    stats,
    isLoading,
    addItems,
    setAllItems,
    toggleItem,
    removeItem,
    clearAll,
    clearChecked,
  };
}
