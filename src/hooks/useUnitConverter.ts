import { useState, useCallback, useEffect } from 'react';
import { UnitCategory } from '../types';
import { convert, generateConversionFormula, getAvailableUnits } from '../utils/unitConverter';

interface UseUnitConverterReturn {
  category: UnitCategory;
  fromUnit: string;
  toUnit: string;
  value: string;
  result: string;
  formula: string;
  setCategory: (category: UnitCategory) => void;
  setFromUnit: (unit: string) => void;
  setToUnit: (unit: string) => void;
  setValue: (value: string) => void;
}

export const useUnitConverter = (): UseUnitConverterReturn => {
  const [category, setCategory] = useState<UnitCategory>('length');
  const [fromUnit, setFromUnit] = useState<string>('m');
  const [toUnit, setToUnit] = useState<string>('ft');
  const [value, setValue] = useState<string>('1');
  const [result, setResult] = useState<string>('');
  const [formula, setFormula] = useState<string>('');

  // Auto-recalculate when any parameter changes
  const performConversion = useCallback(() => {
    if (!value || value === '' || value === '-') {
      setResult('0');
      setFormula('');
      return;
    }

    const numValue = parseFloat(value);
    
    if (isNaN(numValue)) {
      setResult('0');
      setFormula('');
      return;
    }

    try {
      const convertedValue = convert(numValue, fromUnit, toUnit, category);
      const roundedResult = Math.round(convertedValue * 100000) / 100000;
      setResult(roundedResult.toString());
      
      const conversionFormula = generateConversionFormula(numValue, fromUnit, toUnit, category);
      setFormula(conversionFormula);
    } catch (error) {
      console.error('Conversion error:', error);
      setResult('Error');
      setFormula('');
    }
  }, [value, fromUnit, toUnit, category]);

  // Trigger conversion whenever dependencies change
  useEffect(() => {
    performConversion();
  }, [performConversion]);

  // Handle category change - reset units to first available units
  const handleCategoryChange = useCallback((newCategory: UnitCategory) => {
    setCategory(newCategory);
    const availableUnits = getAvailableUnits(newCategory);
    if (availableUnits.length >= 2) {
      setFromUnit(availableUnits[0]);
      setToUnit(availableUnits[1]);
    }
  }, []);

  return {
    category,
    fromUnit,
    toUnit,
    value,
    result,
    formula,
    setCategory: handleCategoryChange,
    setFromUnit,
    setToUnit,
    setValue
  };
};
