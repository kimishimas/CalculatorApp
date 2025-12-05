export type CalculatorError = 
  | 'DIVISION_BY_ZERO'
  | 'INVALID_INPUT'
  | 'OVERFLOW'
  | 'CONVERSION_ERROR';

export class CalculatorException extends Error {
  constructor(public type: CalculatorError, message: string) {
    super(message);
    this.name = 'CalculatorException';
  }
}

// Calculator limit constants
export const MAX_DIGITS = 10; // Maximum display digits
export const DECIMAL_PRECISION = 8; // Maximum decimal places
const MAX_SAFE_VALUE = 9999999999; // Maximum value for 10 digits

/**
 * Fix floating point precision errors
 * Ensures 0.1 + 0.2 = 0.3
 */
export function fixFloatingPoint(value: number): number {
  return Math.round(value * Math.pow(10, DECIMAL_PRECISION)) / Math.pow(10, DECIMAL_PRECISION);
}

/**
 * Check if value is within display digit limit
 */
export function isWithinDisplayLimit(value: number): boolean {
  const str = value.toString().replace('.', '').replace('-', '');
  return str.length <= MAX_DIGITS;
}

/**
 * Addition operation
 */
export function add(a: number, b: number): number {
  const result = fixFloatingPoint(a + b);
  
  if (!isFinite(result) || Math.abs(result) > MAX_SAFE_VALUE) {
    throw new CalculatorException('OVERFLOW', 'Error: Number too large');
  }
  
  if (!isWithinDisplayLimit(result)) {
    throw new CalculatorException('OVERFLOW', 'Error: Digit overflow');
  }
  
  return result;
}

/**
 * Subtraction operation
 */
export function subtract(a: number, b: number): number {
  const result = fixFloatingPoint(a - b);
  
  if (!isFinite(result) || Math.abs(result) > MAX_SAFE_VALUE) {
    throw new CalculatorException('OVERFLOW', 'Error: Number too large');
  }
  
  if (!isWithinDisplayLimit(result)) {
    throw new CalculatorException('OVERFLOW', 'Error: Digit overflow');
  }
  
  return result;
}

/**
 * Multiplication operation
 */
export function multiply(a: number, b: number): number {
  const result = fixFloatingPoint(a * b);
  
  if (!isFinite(result) || Math.abs(result) > MAX_SAFE_VALUE) {
    throw new CalculatorException('OVERFLOW', 'Error: Number too large');
  }
  
  if (!isWithinDisplayLimit(result)) {
    throw new CalculatorException('OVERFLOW', 'Error: Digit overflow');
  }
  
  return result;
}

/**
 * Division operation
 */
export function divide(a: number, b: number): number {
  if (b === 0) {
    throw new CalculatorException('DIVISION_BY_ZERO', 'Error: Cannot divide by zero');
  }
  
  const result = fixFloatingPoint(a / b);
  
  if (!isFinite(result) || Math.abs(result) > MAX_SAFE_VALUE) {
    throw new CalculatorException('OVERFLOW', 'Error: Number too large');
  }
  
  if (!isWithinDisplayLimit(result)) {
    throw new CalculatorException('OVERFLOW', 'Error: Digit overflow');
  }
  
  return result;
}

/**
 * Validate input value
 */
export function validateInput(value: string): boolean {
  if (value === '' || value === '-') {
    return true; // Allow input in progress
  }
  
  const num = parseFloat(value);
  if (isNaN(num) || !isFinite(num)) {
    return false;
  }
  
  // Check digit count (excluding decimal point and minus sign)
  const digits = value.replace('.', '').replace('-', '');
  return digits.length <= MAX_DIGITS;
}

/**
 * Format number for display
 */
export function formatNumber(value: number): string {
  if (!isFinite(value)) {
    return 'Error';
  }
  
  // Fix floating point precision errors
  const fixed = fixFloatingPoint(value);
  
  // Remove unnecessary trailing zeros
  return fixed.toString();
}
