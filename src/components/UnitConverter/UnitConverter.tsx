import React from 'react';
import { UnitConverterProps } from '../../types';
import { useUnitConverter } from '../../hooks/useUnitConverter';
import { CategorySelector } from './CategorySelector';
import { UnitSelector } from './UnitSelector';
import { ConversionDisplay } from './ConversionDisplay';
import './UnitConverter.css';

export const UnitConverter: React.FC<UnitConverterProps> = ({ theme }) => {
  const {
    category,
    fromUnit,
    toUnit,
    value,
    result,
    formula,
    setCategory,
    setFromUnit,
    setToUnit,
    setValue
  } = useUnitConverter();

  return (
    <div 
      className="unit-converter"
      role="region"
      aria-label="単位変換ツール"
      style={{
        backgroundColor: theme.colors.background,
        color: theme.colors.buttonText
      }}
    >
      <h2 className="unit-converter-title" id="unit-converter-heading">単位変換</h2>
      
      <CategorySelector
        selectedCategory={category}
        onCategoryChange={setCategory}
      />

      <div className="unit-selectors">
        <UnitSelector
          category={category}
          selectedUnit={fromUnit}
          onUnitChange={setFromUnit}
          label="変換元"
        />

        <div className="conversion-arrow">→</div>

        <UnitSelector
          category={category}
          selectedUnit={toUnit}
          onUnitChange={setToUnit}
          label="変換先"
        />
      </div>

      <ConversionDisplay
        value={value}
        result={result}
        formula={formula}
        onValueChange={setValue}
        theme={theme}
      />
    </div>
  );
};
