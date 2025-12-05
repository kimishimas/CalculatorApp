import React from 'react';
import { Button } from '../common/Button';
import { Operation } from '../../types';
import './Keypad.css';

export interface KeypadProps {
  onDigitClick: (digit: string) => void;
  onOperatorClick: (operation: Operation) => void;
  onDecimalClick: () => void;
  onEqualsClick: () => void;
  onClearClick: () => void;
  onBackspaceClick: () => void;
}

/**
 * Keypad component containing all calculator buttons
 * Includes digits (0-9), operators (+, -, ×, ÷), decimal point, equals, clear, and backspace
 */
export const Keypad: React.FC<KeypadProps> = ({
  onDigitClick,
  onOperatorClick,
  onDecimalClick,
  onEqualsClick,
  onClearClick,
  onBackspaceClick
}) => {
  return (
    <div className="calculator-keypad" role="group" aria-label="Calculator keypad">
      {/* Row 1: Clear, Backspace, Divide */}
      <div className="keypad__row">
        <Button 
          variant="function" 
          onClick={onClearClick}
          ariaLabel="Clear"
          className="keypad__button"
        >
          C
        </Button>
        <Button 
          variant="function" 
          onClick={onBackspaceClick}
          ariaLabel="Backspace"
          className="keypad__button"
        >
          ⌫
        </Button>
        <Button 
          variant="operator" 
          onClick={() => onOperatorClick('divide')}
          ariaLabel="Divide"
          className="keypad__button"
        >
          ÷
        </Button>
      </div>

      {/* Row 2: 7, 8, 9, Multiply */}
      <div className="keypad__row">
        <Button 
          variant="digit" 
          onClick={() => onDigitClick('7')}
          ariaLabel="7"
          className="keypad__button"
        >
          7
        </Button>
        <Button 
          variant="digit" 
          onClick={() => onDigitClick('8')}
          ariaLabel="8"
          className="keypad__button"
        >
          8
        </Button>
        <Button 
          variant="digit" 
          onClick={() => onDigitClick('9')}
          ariaLabel="9"
          className="keypad__button"
        >
          9
        </Button>
        <Button 
          variant="operator" 
          onClick={() => onOperatorClick('multiply')}
          ariaLabel="Multiply"
          className="keypad__button"
        >
          ×
        </Button>
      </div>

      {/* Row 3: 4, 5, 6, Subtract */}
      <div className="keypad__row">
        <Button 
          variant="digit" 
          onClick={() => onDigitClick('4')}
          ariaLabel="4"
          className="keypad__button"
        >
          4
        </Button>
        <Button 
          variant="digit" 
          onClick={() => onDigitClick('5')}
          ariaLabel="5"
          className="keypad__button"
        >
          5
        </Button>
        <Button 
          variant="digit" 
          onClick={() => onDigitClick('6')}
          ariaLabel="6"
          className="keypad__button"
        >
          6
        </Button>
        <Button 
          variant="operator" 
          onClick={() => onOperatorClick('subtract')}
          ariaLabel="Subtract"
          className="keypad__button"
        >
          −
        </Button>
      </div>

      {/* Row 4: 1, 2, 3, Add */}
      <div className="keypad__row">
        <Button 
          variant="digit" 
          onClick={() => onDigitClick('1')}
          ariaLabel="1"
          className="keypad__button"
        >
          1
        </Button>
        <Button 
          variant="digit" 
          onClick={() => onDigitClick('2')}
          ariaLabel="2"
          className="keypad__button"
        >
          2
        </Button>
        <Button 
          variant="digit" 
          onClick={() => onDigitClick('3')}
          ariaLabel="3"
          className="keypad__button"
        >
          3
        </Button>
        <Button 
          variant="operator" 
          onClick={() => onOperatorClick('add')}
          ariaLabel="Add"
          className="keypad__button"
        >
          +
        </Button>
      </div>

      {/* Row 5: 0, Decimal, Equals */}
      <div className="keypad__row">
        <Button 
          variant="digit" 
          onClick={() => onDigitClick('0')}
          ariaLabel="0"
          className="keypad__button keypad__button--wide"
        >
          0
        </Button>
        <Button 
          variant="digit" 
          onClick={onDecimalClick}
          ariaLabel="Decimal point"
          className="keypad__button"
        >
          .
        </Button>
        <Button 
          variant="equals" 
          onClick={onEqualsClick}
          ariaLabel="Equals"
          className="keypad__button"
        >
          =
        </Button>
      </div>
    </div>
  );
};
