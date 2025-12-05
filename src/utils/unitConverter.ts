import { 
  UnitCategory, 
  UnitCategoryDefinition, 
  lengthUnits, 
  weightUnits 
} from '../types';

/**
 * Get unit definition for a category
 */
export function getUnitCategory(category: UnitCategory): UnitCategoryDefinition {
  switch (category) {
    case 'length':
      return lengthUnits;
    case 'weight':
      return weightUnits;
    default:
      throw new Error(`Unknown category: ${category}`);
  }
}

/**
 * Perform unit conversion
 * @param value Value to convert
 * @param fromUnit Source unit
 * @param toUnit Target unit
 * @param category Unit category
 * @returns Converted value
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
    throw new Error(`Unknown unit: ${fromUnit}`);
  }
  
  if (!toUnitDef) {
    throw new Error(`Unknown unit: ${toUnit}`);
  }
  
  // Convert from source unit to base unit
  const baseValue = fromUnitDef.toBase(value);
  
  // Convert from base unit to target unit
  const result = toUnitDef.fromBase(baseValue);
  
  return result;
}

/**
 * Generate conversion formula for display
 * @param value Source value
 * @param fromUnit Source unit
 * @param toUnit Target unit
 * @param category Unit category
 * @returns Conversion formula string (e.g., "1 m = 3.28 ft")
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
  
  // Round result to appropriate precision
  const roundedResult = Math.round(result * 100000) / 100000;
  
  return `${value} ${fromUnitDef.symbol} = ${roundedResult} ${toUnitDef.symbol}`;
}

/**
 * Get list of all unit symbols in a category
 */
export function getAvailableUnits(category: UnitCategory): string[] {
  const categoryDef = getUnitCategory(category);
  return Object.keys(categoryDef.units);
}

/**
 * Get display name for a unit
 */
export function getUnitDisplayName(unit: string, category: UnitCategory): string {
  const categoryDef = getUnitCategory(category);
  const unitDef = categoryDef.units[unit];
  
  if (!unitDef) {
    return unit;
  }
  
  return `${unitDef.name} (${unitDef.symbol})`;
}
