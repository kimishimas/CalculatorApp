import React, { useMemo } from 'react';
import { useTheme } from '../../contexts/ThemeContext';
import { TaxMode } from '../../types';
import './Display.css';

export interface DisplayProps {
  value: string;
  cursorPosition?: number;
  showCursor?: boolean;
  taxMode?: TaxMode | null;
}

/**
 * Display component for the calculator
 * Shows the current value with cursor support and tax status indicator
 */
export const Display: React.FC<DisplayProps> = React.memo(({
  value,
  cursorPosition = value.length,
  showCursor = false,
  taxMode = null
}) => {
  const { theme } = useTheme();

  // Format the display value with proper number formatting
  const formatValue = (val: string): string => {
    // If it's an error message, return as-is
    if (val.includes('Error')) {
      return val;
    }

    // Handle empty or zero
    if (!val || val === '0') {
      return '0';
    }

    return val;
  };

  // Split the value at cursor position for cursor rendering
  const renderValueWithCursor = () => {
    if (!showCursor) {
      return <span className="display__value-text">{formatValue(value)}</span>;
    }

    const beforeCursor = value.slice(0, cursorPosition);
    const afterCursor = value.slice(cursorPosition);

    return (
      <span className="display__value-text">
        {beforeCursor}
        <span className="display__cursor" aria-hidden="true">|</span>
        {afterCursor}
      </span>
    );
  };

  // Determine tax status text
  const getTaxStatusText = (): string | null => {
    if (!taxMode) return null;
    
    if (taxMode.applied) {
      return `Tax incl. ${taxMode.rate}%`;
    } else {
      return `Tax excl. ${taxMode.rate}%`;
    }
  };

  const taxStatusText = getTaxStatusText();

  // Memoize style object
  const displayStyle = useMemo(() => ({
    '--display-bg-color': theme.colors.display,
    '--display-text-color': theme.colors.buttonText,
    '--display-font': theme.fonts.display,
  } as React.CSSProperties), [theme.colors.display, theme.colors.buttonText, theme.fonts.display]);

  return (
    <div 
      className="calculator-display"
      style={displayStyle}
    >
      <div className="display__container">
        {taxStatusText && (
          <div className="display__tax-status" aria-label={taxStatusText}>
            {taxStatusText}
          </div>
        )}
        <div 
          className="display__value"
          role="textbox"
          aria-label="Calculation result"
          aria-readonly="true"
        >
          {renderValueWithCursor()}
        </div>
      </div>
    </div>
  );
});
