import { useEffect } from 'react';
import { useCalculator } from '../contexts/CalculatorContext';
import { Operation } from '../types';

type AppMode = 'calculator' | 'clock' | 'unitConverter';

interface UseKeyboardShortcutsProps {
  mode: AppMode;
  onModeChange: (mode: AppMode) => void;
}

export function useKeyboardShortcuts({ mode, onModeChange }: UseKeyboardShortcutsProps) {
  const calculator = useCalculator();

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      const key = event.key;
      
      // Tab key for mode switching
      if (key === 'Tab') {
        event.preventDefault();
        
        const modes: AppMode[] = ['calculator', 'clock', 'unitConverter'];
        const currentIndex = modes.indexOf(mode);
        const nextIndex = (currentIndex + 1) % modes.length;
        onModeChange(modes[nextIndex]);
        return;
      }

      // Disable calculator keyboard operations outside calculator mode
      if (mode !== 'calculator') {
        return;
      }

      // Number keys (0-9)
      if (/^[0-9]$/.test(key)) {
        event.preventDefault();
        calculator.inputDigit(key);
        return;
      }

      // Decimal point
      if (key === '.' || key === ',') {
        event.preventDefault();
        calculator.inputDecimal();
        return;
      }

      // Operator keys
      const operatorMap: Record<string, Operation> = {
        '+': 'add',
        '-': 'subtract',
        '*': 'multiply',
        '/': 'divide',
        '×': 'multiply',
        '÷': 'divide',
      };

      if (key in operatorMap) {
        event.preventDefault();
        calculator.performOperation(operatorMap[key]);
        return;
      }

      // Enter or = to calculate
      if (key === 'Enter' || key === '=') {
        event.preventDefault();
        calculator.calculate();
        return;
      }

      // Escape or C to clear
      if (key === 'Escape' || key.toLowerCase() === 'c') {
        event.preventDefault();
        calculator.clear();
        return;
      }

      // Backspace to delete one character
      if (key === 'Backspace') {
        event.preventDefault();
        calculator.backspace();
        return;
      }

      // Arrow keys for cursor movement
      if (key === 'ArrowLeft') {
        event.preventDefault();
        calculator.moveCursor('left');
        return;
      }

      if (key === 'ArrowRight') {
        event.preventDefault();
        calculator.moveCursor('right');
        return;
      }
    };

    // Add global keyboard event listener
    window.addEventListener('keydown', handleKeyDown);

    // Cleanup
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [mode, onModeChange, calculator]);
}
