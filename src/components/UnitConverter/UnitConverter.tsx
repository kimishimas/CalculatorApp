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
      aria-label="Unit converter tool"
      style={{
        backgroundColor: theme.colors.background,
        color: theme.colors.buttonText
      }}
    >
      <h2 className="unit-converter-title" id="unit-converter-heading">Unit Converter</h2>
      
      <CategorySelector
        selectedCategory={category}
        onCategoryChange={setCategory}
      />

      <div className="unit-selectors">
        <UnitSelector
          category={category}
          selectedUnit={fromUnit}
          onUnitChange={setFromUnit}
          label="From"
        />

        <div className="conversion-arrow">→</div>

        <UnitSelector
          category={category}
          selectedUnit={toUnit}
          onUnitChange={setToUnit}
          label="To"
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
