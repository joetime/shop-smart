import { useState, useCallback } from 'react';
import { GroceryItem } from '../types';
import { scanGroceryList } from '../services/api';

export function useScanner() {
  const [isScanning, setIsScanning] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [lastScanResult, setLastScanResult] = useState<GroceryItem[] | null>(null);

  const scan = useCallback(async (file: File): Promise<GroceryItem[]> => {
    setIsScanning(true);
    setError(null);
    
    try {
      const response = await scanGroceryList(file);
      
      if (response.success) {
        setLastScanResult(response.items);
        return response.items;
      } else {
        throw new Error(response.message || 'Failed to scan image');
      }
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to scan image';
      setError(errorMessage);
      throw err;
    } finally {
      setIsScanning(false);
    }
  }, []);

  const clearError = useCallback(() => {
    setError(null);
  }, []);

  return {
    isScanning,
    error,
    lastScanResult,
    scan,
    clearError,
  };
}
