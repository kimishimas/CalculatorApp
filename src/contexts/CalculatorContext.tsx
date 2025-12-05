import { createContext, useContext, useReducer, ReactNode, useCallback, useMemo } from 'react';
import { CalculatorState, Operation } from '../types';
import { add, subtract, multiply, divide, validateInput, CalculatorException, MAX_DIGITS } from '../utils/calculator';
import { calculateWithTax, calculateWithoutTax } from '../utils/taxCalculator';

// ============================================================================
// Action Types
// ============================================================================

type CalculatorAction =
  | { type: 'INPUT_DIGIT'; payload: string }
  | { type: 'INPUT_DECIMAL' }
  | { type: 'PERFORM_OPERATION'; payload: Operation }
  | { type: 'CALCULATE' }
  | { type: 'CLEAR' }
  | { type: 'BACKSPACE' }
  | { type: 'APPLY_TAX'; payload: number }
  | { type: 'MOVE_CURSOR'; payload: 'left' | 'right' }
  | { type: 'INSERT_AT_CURSOR'; payload: string }
  | { type: 'SET_DISPLAY'; payload: string };

// ============================================================================
// Initial State
// ============================================================================

const initialState: CalculatorState = {
  display: '0',
  currentValue: 0,
  previousValue: 0,
  operation: null,
  isNewInput: true,
  cursorPosition: 1,
  taxMode: null,
};

// ============================================================================
// Reducer
// ============================================================================

function calculatorReducer(state: CalculatorState, action: CalculatorAction): CalculatorState {
  switch (action.type) {
    case 'INPUT_DIGIT': {
      const digit = action.payload;
      
      if (state.isNewInput) {
        return {
          ...state,
          display: digit,
          isNewInput: false,
          cursorPosition: digit.length,
        };
      }
      
      const newDisplay = state.display === '0' ? digit : state.display + digit;
      
      // Check digit limit (excluding decimal point and minus sign)
      const digitCount = newDisplay.replace('.', '').replace('-', '').length;
      if (digitCount > MAX_DIGITS) {
        return state; // Reject input
      }
      
      return {
        ...state,
        display: newDisplay,
        cursorPosition: newDisplay.length,
      };
    }

    case 'INPUT_DECIMAL': {
      // Reject input if decimal point already exists
      if (state.display.includes('.')) {
        return state;
      }
      
      if (state.isNewInput) {
        return {
          ...state,
          display: '0.',
          isNewInput: false,
          cursorPosition: 2,
        };
      }
      
      const newDisplay = state.display + '.';
      
      // Check digit limit
      const digitCount = newDisplay.replace('.', '').replace('-', '').length;
      if (digitCount > MAX_DIGITS) {
        return state;
      }
      
      return {
        ...state,
        display: newDisplay,
        cursorPosition: newDisplay.length,
      };
    }

    case 'PERFORM_OPERATION': {
      const operation = action.payload;
      const currentValue = parseFloat(state.display);
      
      if (isNaN(currentValue)) {
        return state;
      }
      
      // If an operator is already set, execute calculation first
      if (state.operation !== null && !state.isNewInput) {
        try {
          let result: number;
          
          switch (state.operation) {
            case 'add':
              result = add(state.previousValue, currentValue);
              break;
            case 'subtract':
              result = subtract(state.previousValue, currentValue);
              break;
            case 'multiply':
              result = multiply(state.previousValue, currentValue);
              break;
            case 'divide':
              result = divide(state.previousValue, currentValue);
              break;
            default:
              result = currentValue;
          }
          
          return {
            ...state,
            display: result.toString(),
            currentValue: result,
            previousValue: result,
            operation,
            isNewInput: true,
            cursorPosition: result.toString().length,
          };
        } catch (error) {
          if (error instanceof CalculatorException) {
            return {
              ...state,
              display: error.message,
              isNewInput: true,
            };
          }
          return state;
        }
      }
      
      return {
        ...state,
        previousValue: currentValue,
        operation,
        isNewInput: true,
      };
    }

    case 'CALCULATE': {
      if (state.operation === null) {
        return state;
      }
      
      const currentValue = parseFloat(state.display);
      
      if (isNaN(currentValue)) {
        return state;
      }
      
      try {
        let result: number;
        
        switch (state.operation) {
          case 'add':
            result = add(state.previousValue, currentValue);
            break;
          case 'subtract':
            result = subtract(state.previousValue, currentValue);
            break;
          case 'multiply':
            result = multiply(state.previousValue, currentValue);
            break;
          case 'divide':
            result = divide(state.previousValue, currentValue);
            break;
          default:
            result = currentValue;
        }
        
        return {
          ...state,
          display: result.toString(),
          currentValue: result,
          previousValue: 0,
          operation: null,
          isNewInput: true,
          cursorPosition: result.toString().length,
        };
      } catch (error) {
        if (error instanceof CalculatorException) {
          return {
            ...state,
            display: error.message,
            operation: null,
            isNewInput: true,
          };
        }
        return state;
      }
    }

    case 'CLEAR': {
      return {
        ...initialState,
      };
    }

    case 'BACKSPACE': {
      if (state.isNewInput || state.display.length <= 1) {
        return {
          ...state,
          display: '0',
          isNewInput: true,
          cursorPosition: 1,
        };
      }
      
      const newDisplay = state.display.slice(0, -1);
      
      return {
        ...state,
        display: newDisplay || '0',
        cursorPosition: Math.max(0, state.cursorPosition - 1),
      };
    }

    case 'APPLY_TAX': {
      const rate = action.payload;
      const currentValue = parseFloat(state.display);
      
      if (isNaN(currentValue)) {
        return state;
      }
      
      // If tax mode is already applied
      if (state.taxMode && state.taxMode.applied && state.taxMode.rate === rate) {
        // Revert to amount without tax
        const withoutTax = calculateWithoutTax(currentValue, rate);
        
        return {
          ...state,
          display: withoutTax.toString(),
          currentValue: withoutTax,
          taxMode: { rate, applied: false },
          isNewInput: true,
          cursorPosition: withoutTax.toString().length,
        };
      }
      
      // Calculate amount with tax
      const withTax = calculateWithTax(currentValue, rate);
      
      return {
        ...state,
        display: withTax.toString(),
        currentValue: withTax,
        taxMode: { rate, applied: true },
        isNewInput: true,
        cursorPosition: withTax.toString().length,
      };
    }

    case 'MOVE_CURSOR': {
      const direction = action.payload;
      const maxPosition = state.display.length;
      
      if (direction === 'left') {
        return {
          ...state,
          cursorPosition: Math.max(0, state.cursorPosition - 1),
        };
      } else {
        return {
          ...state,
          cursorPosition: Math.min(maxPosition, state.cursorPosition + 1),
        };
      }
    }

    case 'INSERT_AT_CURSOR': {
      const value = action.payload;
      const { display, cursorPosition } = state;
      
      const before = display.slice(0, cursorPosition);
      const after = display.slice(cursorPosition);
      const newDisplay = before + value + after;
      
      if (!validateInput(newDisplay)) {
        return state;
      }
      
      return {
        ...state,
        display: newDisplay,
        cursorPosition: cursorPosition + value.length,
        isNewInput: false,
      };
    }

    case 'SET_DISPLAY': {
      const newDisplay = action.payload;
      
      return {
        ...state,
        display: newDisplay,
        currentValue: parseFloat(newDisplay) || 0,
        isNewInput: true,
        cursorPosition: newDisplay.length,
      };
    }

    default:
      return state;
  }
}

// ============================================================================
// Context
// ============================================================================

interface CalculatorContextValue {
  state: CalculatorState;
  inputDigit: (digit: string) => void;
  inputDecimal: () => void;
  performOperation: (operation: Operation) => void;
  calculate: () => void;
  clear: () => void;
  backspace: () => void;
  applyTax: (rate: number) => void;
  moveCursor: (direction: 'left' | 'right') => void;
  insertAtCursor: (value: string) => void;
  setDisplay: (value: string) => void;
}

const CalculatorContext = createContext<CalculatorContextValue | undefined>(undefined);

// ============================================================================
// Provider
// ============================================================================

interface CalculatorProviderProps {
  children: ReactNode;
}

export function CalculatorProvider({ children }: CalculatorProviderProps) {
  const [state, dispatch] = useReducer(calculatorReducer, initialState);

  // Memoize action functions to prevent unnecessary re-renders
  const inputDigit = useCallback((digit: string) => {
    dispatch({ type: 'INPUT_DIGIT', payload: digit });
  }, []);

  const inputDecimal = useCallback(() => {
    dispatch({ type: 'INPUT_DECIMAL' });
  }, []);

  const performOperation = useCallback((operation: Operation) => {
    dispatch({ type: 'PERFORM_OPERATION', payload: operation });
  }, []);

  const calculate = useCallback(() => {
    dispatch({ type: 'CALCULATE' });
  }, []);

  const clear = useCallback(() => {
    dispatch({ type: 'CLEAR' });
  }, []);

  const backspace = useCallback(() => {
    dispatch({ type: 'BACKSPACE' });
  }, []);

  const applyTax = useCallback((rate: number) => {
    dispatch({ type: 'APPLY_TAX', payload: rate });
  }, []);

  const moveCursor = useCallback((direction: 'left' | 'right') => {
    dispatch({ type: 'MOVE_CURSOR', payload: direction });
  }, []);

  const insertAtCursor = useCallback((value: string) => {
    dispatch({ type: 'INSERT_AT_CURSOR', payload: value });
  }, []);

  const setDisplay = useCallback((value: string) => {
    dispatch({ type: 'SET_DISPLAY', payload: value });
  }, []);

  const value: CalculatorContextValue = useMemo(() => ({
    state,
    inputDigit,
    inputDecimal,
    performOperation,
    calculate,
    clear,
    backspace,
    applyTax,
    moveCursor,
    insertAtCursor,
    setDisplay,
  }), [state, inputDigit, inputDecimal, performOperation, calculate, clear, backspace, applyTax, moveCursor, insertAtCursor, setDisplay]);

  return (
    <CalculatorContext.Provider value={value}>
      {children}
    </CalculatorContext.Provider>
  );
}

// ============================================================================
// Hook
// ============================================================================

export function useCalculator() {
  const context = useContext(CalculatorContext);
  
  if (context === undefined) {
    throw new Error('useCalculator must be used within a CalculatorProvider');
  }
  
  return context;
}
