import { createContext, useContext, useReducer, ReactNode, useCallback, useMemo, useEffect, useRef } from 'react';
import { CalculatorState, Operation } from '../types';
import { add, subtract, multiply, divide, validateInput, CalculatorException, MAX_DIGITS } from '../utils/calculator';
import { calculateWithTax, calculateWithoutTax } from '../utils/taxCalculator';
import { useTheme } from './ThemeContext';
import { useHistory } from './HistoryContext';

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
  | { type: 'SET_DISPLAY'; payload: string }
  | { type: 'CLEAR_DARKNESS_EFFECT' }
  | { type: 'TRIGGER_DARKNESS_EFFECT' }
  | { type: 'SET_THEME'; payload: { name: string; features?: { darknessEffect?: boolean } } };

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
  darknessEffect: {
    isActive: false,
    calculationCount: 0,
  },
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
          darknessEffect: {
            ...state.darknessEffect,
            isActive: false,
          },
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
        darknessEffect: {
          ...state.darknessEffect,
          isActive: false,
        },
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
            darknessEffect: {
              ...state.darknessEffect,
              isActive: false,
            },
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
        darknessEffect: {
          ...state.darknessEffect,
          isActive: false,
        },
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
        
        // Note: Darkness effect activation will be handled in the provider
        // using the current theme information
        return {
          ...state,
          display: result.toString(),
          currentValue: result,
          previousValue: 0,
          operation: null,
          isNewInput: true,
          cursorPosition: result.toString().length,
          darknessEffect: {
            ...state.darknessEffect,
            calculationCount: state.darknessEffect.calculationCount + 1,
          },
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

    case 'CLEAR_DARKNESS_EFFECT': {
      return {
        ...state,
        darknessEffect: {
          ...state.darknessEffect,
          isActive: false,
        },
      };
    }

    case 'TRIGGER_DARKNESS_EFFECT': {
      return {
        ...state,
        darknessEffect: {
          ...state.darknessEffect,
          isActive: true,
        },
      };
    }

    case 'SET_THEME': {
      // This action is used to check if darkness effect should be activated
      // after calculation based on the current theme
      const { name, features } = action.payload;
      const shouldActivate = 
        name === 'halloween' && 
        features?.darknessEffect === true && 
        state.darknessEffect.calculationCount % 8 === 0 &&
        state.darknessEffect.calculationCount > 0;
      
      return {
        ...state,
        darknessEffect: {
          ...state.darknessEffect,
          isActive: shouldActivate,
        },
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
  clearDarknessEffect: () => void;
  triggerDarknessEffect: () => void;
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
  const { theme } = useTheme();
  const { addEntry } = useHistory();
  
  // Track previous state to detect when calculation is complete
  const prevStateRef = useRef<CalculatorState>(state);

  // Add history entry when calculation is complete
  useEffect(() => {
    const prevState = prevStateRef.current;
    const currentState = state;
    
    // Check if a calculation just completed
    // (operation was set, now it's null, and display changed)
    if (
      prevState.operation !== null &&
      currentState.operation === null &&
      prevState.display !== currentState.display &&
      currentState.isNewInput &&
      !currentState.display.startsWith('Error')
    ) {
      // Build expression string
      const operatorSymbols: Record<Operation, string> = {
        add: '+',
        subtract: '-',
        multiply: '×',
        divide: '÷',
      };
      
      const operator = operatorSymbols[prevState.operation];
      const expression = `${prevState.previousValue} ${operator} ${prevState.currentValue}`;
      
      // Determine entry type
      const entryType = currentState.taxMode?.applied ? 'tax' : 'calculation';
      
      // Add to history
      addEntry({
        type: entryType,
        expression,
        result: currentState.display,
      });
    }
    
    // Update ref for next comparison
    prevStateRef.current = currentState;
  }, [state, addEntry]);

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
    // Check if darkness effect should be activated after calculation
    // This needs to happen after the CALCULATE action updates the count
    setTimeout(() => {
      dispatch({ 
        type: 'SET_THEME', 
        payload: { 
          name: theme.name, 
          features: theme.features 
        } 
      });
    }, 0);
  }, [theme]);

  const clear = useCallback(() => {
    dispatch({ type: 'CLEAR' });
  }, []);

  const backspace = useCallback(() => {
    dispatch({ type: 'BACKSPACE' });
  }, []);

  const applyTax = useCallback((rate: number) => {
    const currentValue = parseFloat(state.display);
    const isApplying = !(state.taxMode && state.taxMode.applied && state.taxMode.rate === rate);
    
    dispatch({ type: 'APPLY_TAX', payload: rate });
    
    // Add tax calculation to history
    setTimeout(() => {
      const newValue = isApplying 
        ? calculateWithTax(currentValue, rate)
        : calculateWithoutTax(currentValue, rate);
      
      const expression = isApplying
        ? `${currentValue} + ${rate}% tax`
        : `${currentValue} - ${rate}% tax`;
      
      addEntry({
        type: 'tax',
        expression,
        result: newValue.toString(),
      });
    }, 0);
  }, [state.display, state.taxMode, addEntry]);

  const moveCursor = useCallback((direction: 'left' | 'right') => {
    dispatch({ type: 'MOVE_CURSOR', payload: direction });
  }, []);

  const insertAtCursor = useCallback((value: string) => {
    dispatch({ type: 'INSERT_AT_CURSOR', payload: value });
  }, []);

  const setDisplay = useCallback((value: string) => {
    dispatch({ type: 'SET_DISPLAY', payload: value });
  }, []);

  const clearDarknessEffect = useCallback(() => {
    dispatch({ type: 'CLEAR_DARKNESS_EFFECT' });
  }, []);

  const triggerDarknessEffect = useCallback(() => {
    dispatch({ type: 'TRIGGER_DARKNESS_EFFECT' });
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
    clearDarknessEffect,
    triggerDarknessEffect,
  }), [state, inputDigit, inputDecimal, performOperation, calculate, clear, backspace, applyTax, moveCursor, insertAtCursor, setDisplay, clearDarknessEffect, triggerDarknessEffect]);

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
