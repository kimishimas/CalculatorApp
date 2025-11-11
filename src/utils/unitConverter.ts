import { 
  UnitCategory, 
  UnitCategoryDefinition, 
  lengthUnits, 
  weightUnits 
} from '../types';

/**
 * カテゴリに応じた単位定義を取得
 */
export function getUnitCategory(category: UnitCategory): UnitCategoryDefinition {
  switch (category) {
    case 'length':
      return lengthUnits;
    case 'weight':
      return weightUnits;
    default:
      throw new Error(`未知のカテゴリ: ${category}`);
  }
}

/**
 * 単位変換を実行
 * @param value 変換元の値
 * @param fromUnit 変換元の単位
 * @param toUnit 変換先の単位
 * @param category 単位カテゴリ
 * @returns 変換後の値
 */
export function convert(
  value: number,
  fromUnit: string,
  toUnit: string,
  category: UnitCategory
): number {
  const categoryDef = getUnitCategory(category);
  
  const fromUnitDef = categoryDef.units[fromUnit];
  const toUnitDef = categoryDef.units[toUnit];
  
  if (!fromUnitDef) {
    throw new Error(`未知の単位: ${fromUnit}`);
  }
  
  if (!toUnitDef) {
    throw new Error(`未知の単位: ${toUnit}`);
  }
  
  // 変換元の単位から基準単位に変換
  const baseValue = fromUnitDef.toBase(value);
  
  // 基準単位から変換先の単位に変換
  const result = toUnitDef.fromBase(baseValue);
  
  return result;
}

/**
 * 変換式を生成（表示用）
 * @param value 変換元の値
 * @param fromUnit 変換元の単位
 * @param toUnit 変換先の単位
 * @param category 単位カテゴリ
 * @returns 変換式の文字列（例: "1 m = 3.28 ft"）
 */
export function generateConversionFormula(
  value: number,
  fromUnit: string,
  toUnit: string,
  category: UnitCategory
): string {
  const categoryDef = getUnitCategory(category);
  
  const fromUnitDef = categoryDef.units[fromUnit];
  const toUnitDef = categoryDef.units[toUnit];
  
  if (!fromUnitDef || !toUnitDef) {
    return '';
  }
  
  const result = convert(value, fromUnit, toUnit, category);
  
  // 結果を適切な桁数で丸める
  const roundedResult = Math.round(result * 100000) / 100000;
  
  return `${value} ${fromUnitDef.symbol} = ${roundedResult} ${toUnitDef.symbol}`;
}

/**
 * カテゴリ内の全単位のシンボルリストを取得
 */
export function getAvailableUnits(category: UnitCategory): string[] {
  const categoryDef = getUnitCategory(category);
  return Object.keys(categoryDef.units);
}

/**
 * 単位の表示名を取得
 */
export function getUnitDisplayName(unit: string, category: UnitCategory): string {
  const categoryDef = getUnitCategory(category);
  const unitDef = categoryDef.units[unit];
  
  if (!unitDef) {
    return unit;
  }
  
  return `${unitDef.name} (${unitDef.symbol})`;
}
