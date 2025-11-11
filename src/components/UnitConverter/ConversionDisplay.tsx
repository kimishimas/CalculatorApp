import React from 'react';
import { Theme } from '../../types';
import './ConversionDisplay.css';

interface ConversionDisplayProps {
  value: string;
  result: string;
  formula: string;
  onValueChange: (value: string) => void;
  theme: Theme;
}

export const ConversionDisplay: React.FC<ConversionDisplayProps> = ({
  value,
  result,
  formula,
  onValueChange,
  theme
}) => {
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newValue = e.target.value;
    // Allow numbers, decimal point, and negative sign
    if (newValue === '' || /^-?\d*\.?\d*$/.test(newValue)) {
      onValueChange(newValue);
    }
  };

  return (
    <div className="conversion-display" role="region" aria-label="変換入力と結果">
      <div className="conversion-input-section">
        <label className="conversion-label" htmlFor="conversion-input">入力値</label>
        <input
          id="conversion-input"
          type="text"
          className="conversion-input"
          value={value}
          onChange={handleInputChange}
          placeholder="0"
          aria-label="変換する値を入力"
          aria-describedby={formula ? "conversion-formula" : undefined}
          style={{
            backgroundColor: theme.colors.display,
            color: theme.colors.buttonText,
            fontFamily: theme.fonts.display
          }}
        />
      </div>

      <div className="conversion-result-section">
        <label className="conversion-label" htmlFor="conversion-result">変換結果</label>
        <div
          id="conversion-result"
          className="conversion-result"
          role="status"
          aria-live="polite"
          aria-atomic="true"
          style={{
            backgroundColor: theme.colors.display,
            color: theme.colors.buttonText,
            fontFamily: theme.fonts.display
          }}
        >
          {result}
        </div>
      </div>

      {formula && (
        <div 
          id="conversion-formula"
          className="conversion-formula"
          role="note"
          aria-label="変換式"
        >
          {formula}
        </div>
      )}
    </div>
  );
};
