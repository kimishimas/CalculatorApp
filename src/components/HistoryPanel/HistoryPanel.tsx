import React, { useCallback, useMemo } from 'react';
import { useHistory } from '../../contexts/HistoryContext';
import { useCalculator } from '../../contexts/CalculatorContext';
import { useTheme } from '../../contexts/ThemeContext';
import { Modal } from '../common/Modal';
import { HistoryPanelProps, HistoryEntry } from '../../types';
import './HistoryPanel.css';

/**
 * HistoryPanel component displays calculation history
 * Allows users to view, select, and delete history entries
 */
export const HistoryPanel: React.FC<HistoryPanelProps> = React.memo(({
  isOpen,
  onClose,
  onSelectEntry,
  onClearHistory,
}) => {
  const { history, deleteEntry, clearHistory } = useHistory();
  const { setDisplay } = useCalculator();
  const { theme } = useTheme();

  /**
   * Formats timestamp to readable date/time string
   */
  const formatTimestamp = (timestamp: number): string => {
    const date = new Date(timestamp);
    const now = new Date();
    const isToday = date.toDateString() === now.toDateString();
    
    const timeString = date.toLocaleTimeString('ja-JP', {
      hour: '2-digit',
      minute: '2-digit',
    });
    
    if (isToday) {
      return timeString;
    }
    
    const dateString = date.toLocaleDateString('ja-JP', {
      month: 'short',
      day: 'numeric',
    });
    
    return `${dateString} ${timeString}`;
  };

  /**
   * Gets display label for entry type
   */
  const getTypeLabel = (type: HistoryEntry['type']): string => {
    switch (type) {
      case 'calculation':
        return 'Calculation';
      case 'tax':
        return 'Tax Calc';
      case 'conversion':
        return 'Conversion';
      default:
        return '';
    }
  };

  /**
   * Handles clicking on a history entry
   * Loads the result into the calculator display
   */
  const handleEntryClick = useCallback((entry: HistoryEntry) => {
    setDisplay(entry.result);
    onSelectEntry(entry);
    onClose();
  }, [setDisplay, onSelectEntry, onClose]);

  /**
   * Handles deleting a single entry
   */
  const handleDeleteEntry = useCallback((id: string, event: React.MouseEvent) => {
    event.stopPropagation(); // Prevent entry click
    deleteEntry(id);
  }, [deleteEntry]);

  /**
   * Handles clearing all history
   */
  const handleClearAll = useCallback(() => {
    if (window.confirm('Delete all history?')) {
      clearHistory();
      onClearHistory();
    }
  }, [clearHistory, onClearHistory]);

  // Memoize style object
  const panelStyle = useMemo(() => ({
    '--history-bg': theme.colors.background,
    '--history-text': theme.colors.buttonText,
    '--history-border': theme.colors.secondary,
    '--history-hover': theme.colors.primary,
  } as React.CSSProperties), [theme.colors.background, theme.colors.buttonText, theme.colors.secondary, theme.colors.primary]);

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Calculation History" className="history-panel-modal">
      <div 
        className="history-panel"
        style={panelStyle}
      >
        {/* Header with clear all button */}
        <div className="history-panel-header">
          <span className="history-count">
            {history.length > 0 ? `${history.length} entries` : 'No history'}
          </span>
          {history.length > 0 && (
            <button
              className="history-clear-all-button"
              onClick={handleClearAll}
              aria-label="Clear all history"
            >
              Clear All
            </button>
          )}
        </div>

        {/* History entries list */}
        <div className="history-entries">
          {history.length === 0 ? (
            <div className="history-empty">
              <p>No history yet</p>
              <p className="history-empty-hint">Calculations will appear here when you perform them</p>
            </div>
          ) : (
            history.map((entry) => (
              <div
                key={entry.id}
                className="history-entry"
                onClick={() => handleEntryClick(entry)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    handleEntryClick(entry);
                  }
                }}
                aria-label={`History: ${entry.expression} = ${entry.result}`}
              >
                <div className="history-entry-content">
                  <div className="history-entry-header">
                    <span className="history-entry-type">{getTypeLabel(entry.type)}</span>
                    <span className="history-entry-timestamp">
                      {formatTimestamp(entry.timestamp)}
                    </span>
                  </div>
                  <div className="history-entry-expression">{entry.expression}</div>
                  <div className="history-entry-result">= {entry.result}</div>
                </div>
                <button
                  className="history-entry-delete"
                  onClick={(e) => handleDeleteEntry(entry.id, e)}
                  aria-label="Delete this entry"
                  title="Delete"
                >
                  🗑️
                </button>
              </div>
            ))
          )}
        </div>
      </div>
    </Modal>
  );
});
