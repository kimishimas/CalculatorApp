/**
 * LocalStorage utility functions for the calculator app
 * Provides type-safe storage operations with error handling
 */

// Storage keys constants
export const STORAGE_KEYS = {
  THEME: 'calculator_theme',
  HISTORY: 'calculator_history',
  TAX_RATES: 'calculator_tax_rates',
  SETTINGS: 'calculator_settings',
} as const;

/**
 * Retrieves an item from LocalStorage and parses it as JSON
 * @param key - The storage key to retrieve
 * @returns The parsed value or null if not found or error occurs
 */
export function getItem<T>(key: string): T | null {
  try {
    const item = localStorage.getItem(key);
    if (item === null) {
      return null;
    }
    return JSON.parse(item) as T;
  } catch (error) {
    console.error(`Error reading from localStorage (key: ${key}):`, error);
    return null;
  }
}

/**
 * Stores an item in LocalStorage as JSON
 * @param key - The storage key to use
 * @param value - The value to store (will be JSON stringified)
 * @returns true if successful, false otherwise
 */
export function setItem<T>(key: string, value: T): boolean {
  try {
    const serialized = JSON.stringify(value);
    localStorage.setItem(key, serialized);
    return true;
  } catch (error) {
    console.error(`Error writing to localStorage (key: ${key}):`, error);
    return false;
  }
}

/**
 * Removes an item from LocalStorage
 * @param key - The storage key to remove
 * @returns true if successful, false otherwise
 */
export function removeItem(key: string): boolean {
  try {
    localStorage.removeItem(key);
    return true;
  } catch (error) {
    console.error(`Error removing from localStorage (key: ${key}):`, error);
    return false;
  }
}

/**
 * Clears all items from LocalStorage
 * @returns true if successful, false otherwise
 */
export function clearAll(): boolean {
  try {
    localStorage.clear();
    return true;
  } catch (error) {
    console.error('Error clearing localStorage:', error);
    return false;
  }
}

/**
 * Checks if LocalStorage is available
 * @returns true if LocalStorage is available, false otherwise
 */
export function isStorageAvailable(): boolean {
  try {
    const testKey = '__storage_test__';
    localStorage.setItem(testKey, 'test');
    localStorage.removeItem(testKey);
    return true;
  } catch {
    return false;
  }
}
