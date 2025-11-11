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

const MAX_SAFE_VALUE = Number.MAX_SAFE_INTEGER;
const MIN_SAFE_VALUE = Number.MIN_SAFE_INTEGER;

/**
 * 加算を実行
 */
export function add(a: number, b: number): number {
  const result = a + b;
  
  if (!isFinite(result) || result > MAX_SAFE_VALUE || result < MIN_SAFE_VALUE) {
    throw new CalculatorException('OVERFLOW', 'エラー: 数値が大きすぎます');
  }
  
  return result;
}

/**
 * 減算を実行
 */
export function subtract(a: number, b: number): number {
  const result = a - b;
  
  if (!isFinite(result) || result > MAX_SAFE_VALUE || result < MIN_SAFE_VALUE) {
    throw new CalculatorException('OVERFLOW', 'エラー: 数値が大きすぎます');
  }
  
  return result;
}

/**
 * 乗算を実行
 */
export function multiply(a: number, b: number): number {
  const result = a * b;
  
  if (!isFinite(result) || result > MAX_SAFE_VALUE || result < MIN_SAFE_VALUE) {
    throw new CalculatorException('OVERFLOW', 'エラー: 数値が大きすぎます');
  }
  
  return result;
}

/**
 * 除算を実行
 */
export function divide(a: number, b: number): number {
  if (b === 0) {
    throw new CalculatorException('DIVISION_BY_ZERO', 'エラー: 0で割れません');
  }
  
  const result = a / b;
  
  if (!isFinite(result) || result > MAX_SAFE_VALUE || result < MIN_SAFE_VALUE) {
    throw new CalculatorException('OVERFLOW', 'エラー: 数値が大きすぎます');
  }
  
  return result;
}

/**
 * 入力値の検証
 */
export function validateInput(value: string): boolean {
  if (value === '' || value === '-') {
    return true; // 入力中の状態を許可
  }
  
  const num = parseFloat(value);
  return !isNaN(num) && isFinite(num);
}

/**
 * 数値を表示用にフォーマット
 */
export function formatNumber(value: number, maxDecimals: number = 10): string {
  if (!isFinite(value)) {
    return 'エラー';
  }
  
  // 小数点以下の桁数を制限
  const rounded = Math.round(value * Math.pow(10, maxDecimals)) / Math.pow(10, maxDecimals);
  
  // 不要な末尾のゼロを削除
  return rounded.toString();
}
