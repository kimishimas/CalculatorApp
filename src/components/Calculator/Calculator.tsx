import React, { useCallback, useMemo } from 'react';
import { Display } from './Display';
import { Keypad } from './Keypad';
import { TaxButtons } from './TaxButtons';
import { useCalculator } from '../../contexts/CalculatorContext';
import { useTheme } from '../../contexts/ThemeContext';
import { Operation } from '../../types';
import './Calculator.css';

/**
 * Main Calculator component
 * Integrates Display, Keypad, and TaxButtons
 * Keyboard input is handled globally by useKeyboardShortcuts hook in App.tsx
 */
export const Calculator: React.FC = React.memo(() => {
  const { theme } = useTheme();
  const {
    state,
    inputDigit,
    inputDecimal,
    performOperation,
    calculate,
    clear,
    backspace,
    applyTax,
  } = useCalculator();

  // Memoized handler functions for child components to prevent unnecessary re-renders
  const handleDigitClick = useCallback((digit: string) => {
    inputDigit(digit);
  }, [inputDigit]);

  const handleOperatorClick = useCallback((operation: Operation) => {
    performOperation(operation);
  }, [performOperation]);

  const handleDecimalClick = useCallback(() => {
    inputDecimal();
  }, [inputDecimal]);

  const handleEqualsClick = useCallback(() => {
    calculate();
  }, [calculate]);

  const handleClearClick = useCallback(() => {
    clear();
  }, [clear]);

  const handleBackspaceClick = useCallback(() => {
    backspace();
  }, [backspace]);

  const handleTaxClick = useCallback((rate: number) => {
    applyTax(rate);
  }, [applyTax]);

  // Memoize style object to prevent unnecessary re-renders
  const calculatorStyle = useMemo(() => ({
    '--calculator-bg-color': theme.colors.background,
  } as React.CSSProperties), [theme.colors.background]);

  return (
    <div 
      className="calculator"
      role="application"
      aria-label="Calculator"
      style={calculatorStyle}
    >
      <div className="calculator__container">
        <Display
          value={state.display}
          cursorPosition={state.cursorPosition}
          showCursor={false}
          taxMode={state.taxMode}
        />
        
        <Keypad
          onDigitClick={handleDigitClick}
          onOperatorClick={handleOperatorClick}
          onDecimalClick={handleDecimalClick}
          onEqualsClick={handleEqualsClick}
          onClearClick={handleClearClick}
          onBackspaceClick={handleBackspaceClick}
        />
        
        <TaxButtons
          onTaxClick={handleTaxClick}
          currentTaxMode={state.taxMode}
        />
      </div>
    </div>
  );
});
