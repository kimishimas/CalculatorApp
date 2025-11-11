import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { HistoryEntry, HistoryActions } from '../types';
import { getItem, setItem, STORAGE_KEYS } from '../utils/storage';

// Maximum number of history entries to keep
const MAX_HISTORY_ENTRIES = 20;

interface HistoryContextValue extends HistoryActions {
  history: HistoryEntry[];
}

const HistoryContext = createContext<HistoryContextValue | undefined>(undefined);

export const HistoryProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [history, setHistory] = useState<HistoryEntry[]>([]);

  // Load history from LocalStorage on mount
  useEffect(() => {
    const savedHistory = getItem<HistoryEntry[]>(STORAGE_KEYS.HISTORY);
    if (savedHistory && Array.isArray(savedHistory)) {
      setHistory(savedHistory);
    }
  }, []);

  // Save history to LocalStorage whenever it changes
  useEffect(() => {
    setItem(STORAGE_KEYS.HISTORY, history);
  }, [history]);

  /**
   * Adds a new entry to the history
   * Automatically generates id and timestamp
   * Limits history to MAX_HISTORY_ENTRIES (removes oldest entries)
   */
  const addEntry = useCallback((entry: Omit<HistoryEntry, 'id' | 'timestamp'>) => {
    const newEntry: HistoryEntry = {
      ...entry,
      id: `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
      timestamp: Date.now(),
    };

    setHistory((prevHistory) => {
      // Add new entry at the beginning (most recent first)
      const updatedHistory = [newEntry, ...prevHistory];
      
      // Limit to MAX_HISTORY_ENTRIES
      if (updatedHistory.length > MAX_HISTORY_ENTRIES) {
        return updatedHistory.slice(0, MAX_HISTORY_ENTRIES);
      }
      
      return updatedHistory;
    });
  }, []);

  /**
   * Clears all history entries
   */
  const clearHistory = useCallback(() => {
    setHistory([]);
  }, []);

  /**
   * Deletes a specific entry by id
   */
  const deleteEntry = useCallback((id: string) => {
    setHistory((prevHistory) => prevHistory.filter((entry) => entry.id !== id));
  }, []);

  /**
   * Returns the current history array
   */
  const getHistory = useCallback(() => {
    return history;
  }, [history]);

  const value: HistoryContextValue = {
    history,
    addEntry,
    clearHistory,
    deleteEntry,
    getHistory,
  };

  return (
    <HistoryContext.Provider value={value}>
      {children}
    </HistoryContext.Provider>
  );
};

/**
 * Custom hook to use the HistoryContext
 * @throws Error if used outside of HistoryProvider
 */
export const useHistory = (): HistoryContextValue => {
  const context = useContext(HistoryContext);
  if (context === undefined) {
    throw new Error('useHistory must be used within a HistoryProvider');
  }
  return context;
};
