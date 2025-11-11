import React from 'react';
import { UnitCategory } from '../../types';
import { getUnitCategory, getAvailableUnits } from '../../utils/unitConverter';
import './UnitSelector.css';

interface UnitSelectorProps {
  category: UnitCategory;
  selectedUnit: string;
  onUnitChange: (unit: string) => void;
  label: string;
}

export const UnitSelector: React.FC<UnitSelectorProps> = ({
  category,
  selectedUnit,
  onUnitChange,
  label
}) => {
  const categoryDef = getUnitCategory(category);
  const availableUnits = getAvailableUnits(category);

  return (
    <div className="unit-selector">
      <label className="unit-selector-label">{label}</label>
      <select
        className="unit-selector-dropdown"
        value={selectedUnit}
        onChange={(e) => onUnitChange(e.target.value)}
        aria-label={label}
      >
        {availableUnits.map((unitKey) => {
          const unit = categoryDef.units[unitKey];
          return (
            <option key={unitKey} value={unitKey}>
              {unit.name} ({unit.symbol})
            </option>
          );
        })}
      </select>
    </div>
  );
};
