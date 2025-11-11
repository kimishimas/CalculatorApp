/**
 * 税込み金額を計算
 * @param amount 税抜き金額
 * @param taxRate 税率（パーセンテージ、例: 8, 10）
 * @returns 税込み金額
 */
export function calculateWithTax(amount: number, taxRate: number): number {
  if (taxRate < 0) {
    throw new Error('税率は0以上である必要があります');
  }
  
  const taxMultiplier = 1 + (taxRate / 100);
  return amount * taxMultiplier;
}

/**
 * 税抜き金額を計算
 * @param amountWithTax 税込み金額
 * @param taxRate 税率（パーセンテージ、例: 8, 10）
 * @returns 税抜き金額
 */
export function calculateWithoutTax(amountWithTax: number, taxRate: number): number {
  if (taxRate < 0) {
    throw new Error('税率は0以上である必要があります');
  }
  
  const taxMultiplier = 1 + (taxRate / 100);
  return amountWithTax / taxMultiplier;
}

/**
 * 税額を計算
 * @param amount 税抜き金額
 * @param taxRate 税率（パーセンテージ、例: 8, 10）
 * @returns 税額
 */
export function calculateTaxAmount(amount: number, taxRate: number): number {
  if (taxRate < 0) {
    throw new Error('税率は0以上である必要があります');
  }
  
  return amount * (taxRate / 100);
}

/**
 * 税込み金額から税額を逆算
 * @param amountWithTax 税込み金額
 * @param taxRate 税率（パーセンテージ、例: 8, 10）
 * @returns 税額
 */
export function calculateTaxAmountFromTotal(amountWithTax: number, taxRate: number): number {
  if (taxRate < 0) {
    throw new Error('税率は0以上である必要があります');
  }
  
  const taxMultiplier = 1 + (taxRate / 100);
  const amountWithoutTax = amountWithTax / taxMultiplier;
  return amountWithTax - amountWithoutTax;
}
