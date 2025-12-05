import React, { useState, useMemo } from 'react';
import { useTheme } from '../../contexts/ThemeContext';
import { 
  calculateDays, 
  calculateHours, 
  calculateMinutes,
  calculateDaysBetween,
  calculateHoursBetween,
  calculateMinutesBetween,
  parseDate,
  isValidNumber,
  DateCalculationResult
} from '../../utils/dateCalculator';
import './DateCalculator.css';

type CalculationMode = 'add-subtract' | 'difference';
type TimeUnit = 'days' | 'hours' | 'minutes';
type Operation = 'add' | 'subtract';

export const DateCalculator: React.FC = React.memo(() => {
  const { theme } = useTheme();
  
  // State
  const [mode, setMode] = useState<CalculationMode>('add-subtract');
  const [timeUnit, setTimeUnit] = useState<TimeUnit>('days');
  const [operation, setOperation] = useState<Operation>('add');
  
  // Add/Subtract mode
  const [baseDate, setBaseDate] = useState<string>('');
  const [amount, setAmount] = useState<string>('');
  
  // Difference mode
  const [startDate, setStartDate] = useState<string>('');
  const [endDate, setEndDate] = useState<string>('');
  
  const [result, setResult] = useState<DateCalculationResult | null>(null);
  const [error, setError] = useState<string>('');

  // Calculate result
  const handleCalculate = () => {
    setError('');
    setResult(null);

    try {
      if (mode === 'add-subtract') {
        // Validate inputs
        if (!baseDate.trim()) {
          setError('Please enter a base date');
          return;
        }
        if (!amount.trim() || !isValidNumber(amount)) {
          setError('Please enter a valid number');
          return;
        }

        const date = baseDate.trim().toLowerCase() === 'now' 
          ? new Date() 
          : parseDate(baseDate);
        
        if (!date) {
          setError('Invalid date format. Use YYYY-MM-DD or "now"');
          return;
        }

        const numAmount = parseFloat(amount);
        let calcResult: DateCalculationResult;

        switch (timeUnit) {
          case 'days':
            calcResult = calculateDays(date, numAmount, operation);
            break;
          case 'hours':
            calcResult = calculateHours(date, numAmount, operation);
            break;
          case 'minutes':
            calcResult = calculateMinutes(date, numAmount, operation);
            break;
        }

        setResult(calcResult);
      } else {
        // Difference mode
        if (!startDate.trim() || !endDate.trim()) {
          setError('Please enter both dates');
          return;
        }

        const start = startDate.trim().toLowerCase() === 'now' 
          ? new Date() 
          : parseDate(startDate);
        const end = endDate.trim().toLowerCase() === 'now' 
          ? new Date() 
          : parseDate(endDate);

        if (!start || !end) {
          setError('Invalid date format. Use YYYY-MM-DD or "now"');
          return;
        }

        let calcResult: DateCalculationResult;

        switch (timeUnit) {
          case 'days':
            calcResult = calculateDaysBetween(start, end);
            break;
          case 'hours':
            calcResult = calculateHoursBetween(start, end);
            break;
          case 'minutes':
            calcResult = calculateMinutesBetween(start, end);
            break;
        }

        setResult(calcResult);
      }
    } catch (err) {
      setError('Calculation error. Please check your inputs.');
      console.error(err);
    }
  };

  // Use current date/time
  const useNow = () => {
    if (mode === 'add-subtract') {
      setBaseDate('now');
    } else {
      if (!startDate) {
        setStartDate('now');
      } else {
        setEndDate('now');
      }
    }
  };

  // Clear all
  const handleClear = () => {
    setBaseDate('');
    setAmount('');
    setStartDate('');
    setEndDate('');
    setResult(null);
    setError('');
  };

  // Memoized styles
  const containerStyle = useMemo(() => ({
    backgroundColor: theme.colors.background,
    color: theme.colors.buttonText,
    borderColor: theme.colors.secondary,
  }), [theme]);

  const buttonStyle = useMemo(() => ({
    backgroundColor: theme.colors.buttonBackground,
    color: theme.colors.buttonText,
  }), [theme]);

  const activeButtonStyle = useMemo(() => ({
    ...buttonStyle,
    backgroundColor: theme.colors.primary,
  }), [buttonStyle, theme]);

  return (
    <div className="date-calculator" style={containerStyle}>
      <h3 className="date-calculator__title">Date & Time Calculator</h3>

      {/* Mode Selection */}
      <div className="date-calculator__mode-selector">
        <button
          className={`mode-button ${mode === 'add-subtract' ? 'active' : ''}`}
          onClick={() => setMode('add-subtract')}
          style={mode === 'add-subtract' ? activeButtonStyle : buttonStyle}
          aria-label="Add or subtract time"
        >
          Add/Subtract
        </button>
        <button
          className={`mode-button ${mode === 'difference' ? 'active' : ''}`}
          onClick={() => setMode('difference')}
          style={mode === 'difference' ? activeButtonStyle : buttonStyle}
          aria-label="Calculate difference"
        >
          Difference
        </button>
      </div>

      {/* Time Unit Selection */}
      <div className="date-calculator__unit-selector">
        <button
          className={`unit-button ${timeUnit === 'days' ? 'active' : ''}`}
          onClick={() => setTimeUnit('days')}
          style={timeUnit === 'days' ? activeButtonStyle : buttonStyle}
        >
          Days
        </button>
        <button
          className={`unit-button ${timeUnit === 'hours' ? 'active' : ''}`}
          onClick={() => setTimeUnit('hours')}
          style={timeUnit === 'hours' ? activeButtonStyle : buttonStyle}
        >
          Hours
        </button>
        <button
          className={`unit-button ${timeUnit === 'minutes' ? 'active' : ''}`}
          onClick={() => setTimeUnit('minutes')}
          style={timeUnit === 'minutes' ? activeButtonStyle : buttonStyle}
        >
          Minutes
        </button>
      </div>

      {/* Input Section */}
      {mode === 'add-subtract' ? (
        <div className="date-calculator__inputs">
          {/* Operation Selection */}
          <div className="operation-selector">
            <button
              className={`op-button ${operation === 'add' ? 'active' : ''}`}
              onClick={() => setOperation('add')}
              style={operation === 'add' ? activeButtonStyle : buttonStyle}
            >
              +
            </button>
            <button
              className={`op-button ${operation === 'subtract' ? 'active' : ''}`}
              onClick={() => setOperation('subtract')}
              style={operation === 'subtract' ? activeButtonStyle : buttonStyle}
            >
              −
            </button>
          </div>

          <div className="input-group">
            <label htmlFor="base-date">Base Date/Time:</label>
            <input
              id="base-date"
              type="text"
              value={baseDate}
              onChange={(e) => setBaseDate(e.target.value)}
              placeholder='YYYY-MM-DD or "now"'
              className="date-input"
              style={{ borderColor: theme.colors.secondary }}
            />
          </div>

          <div className="input-group">
            <label htmlFor="amount">Amount ({timeUnit}):</label>
            <input
              id="amount"
              type="number"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              placeholder="Enter number"
              className="date-input"
              style={{ borderColor: theme.colors.secondary }}
            />
          </div>
        </div>
      ) : (
        <div className="date-calculator__inputs">
          <div className="input-group">
            <label htmlFor="start-date">Start Date/Time:</label>
            <input
              id="start-date"
              type="text"
              value={startDate}
              onChange={(e) => setStartDate(e.target.value)}
              placeholder='YYYY-MM-DD or "now"'
              className="date-input"
              style={{ borderColor: theme.colors.secondary }}
            />
          </div>

          <div className="input-group">
            <label htmlFor="end-date">End Date/Time:</label>
            <input
              id="end-date"
              type="text"
              value={endDate}
              onChange={(e) => setEndDate(e.target.value)}
              placeholder='YYYY-MM-DD or "now"'
              className="date-input"
              style={{ borderColor: theme.colors.secondary }}
            />
          </div>
        </div>
      )}

      {/* Action Buttons */}
      <div className="date-calculator__actions">
        <button
          className="action-button"
          onClick={useNow}
          style={buttonStyle}
          aria-label="Use current date/time"
        >
          Use Now
        </button>
        <button
          className="action-button calculate-button"
          onClick={handleCalculate}
          style={activeButtonStyle}
          aria-label="Calculate"
        >
          Calculate
        </button>
        <button
          className="action-button"
          onClick={handleClear}
          style={buttonStyle}
          aria-label="Clear all"
        >
          Clear
        </button>
      </div>

      {/* Result Display */}
      {error && (
        <div className="date-calculator__error" role="alert">
          {error}
        </div>
      )}

      {result && (
        <div className="date-calculator__result">
          <div className="result-value" style={{ color: theme.colors.primary }}>
            {result.result}
          </div>
          <div className="result-description">
            {result.description}
          </div>
        </div>
      )}
    </div>
  );
});

DateCalculator.displayName = 'DateCalculator';
