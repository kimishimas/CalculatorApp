import { fixFloatingPoint } from './calculator';

/**
 * Calculate amount with tax
 * @param amount Amount before tax
 * @param taxRate Tax rate (percentage, e.g., 8, 10)
 * @returns Amount with tax
 */
export function calculateWithTax(amount: number, taxRate: number): number {
  if (taxRate < 0) {
    throw new Error('Tax rate must be 0 or greater');
  }
  
  const taxMultiplier = 1 + (taxRate / 100);
  return fixFloatingPoint(amount * taxMultiplier);
}

/**
 * Calculate amount without tax
 * @param amountWithTax Amount with tax
 * @param taxRate Tax rate (percentage, e.g., 8, 10)
 * @returns Amount without tax
 */
export function calculateWithoutTax(amountWithTax: number, taxRate: number): number {
  if (taxRate < 0) {
    throw new Error('Tax rate must be 0 or greater');
  }
  
  const taxMultiplier = 1 + (taxRate / 100);
  return fixFloatingPoint(amountWithTax / taxMultiplier);
}

/**
 * Calculate tax amount
 * @param amount Amount before tax
 * @param taxRate Tax rate (percentage, e.g., 8, 10)
 * @returns Tax amount
 */
export function calculateTaxAmount(amount: number, taxRate: number): number {
  if (taxRate < 0) {
    throw new Error('Tax rate must be 0 or greater');
  }
  
  return fixFloatingPoint(amount * (taxRate / 100));
}

/**
 * Calculate tax amount from total
 * @param amountWithTax Amount with tax
 * @param taxRate Tax rate (percentage, e.g., 8, 10)
 * @returns Tax amount
 */
export function calculateTaxAmountFromTotal(amountWithTax: number, taxRate: number): number {
  if (taxRate < 0) {
    throw new Error('Tax rate must be 0 or greater');
  }
  
  const taxMultiplier = 1 + (taxRate / 100);
  const amountWithoutTax = amountWithTax / taxMultiplier;
  return fixFloatingPoint(amountWithTax - amountWithoutTax);
}
