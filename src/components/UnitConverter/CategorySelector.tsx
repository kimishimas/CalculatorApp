import React from 'react';
import { UnitCategory } from '../../types';
import './CategorySelector.css';

interface CategorySelectorProps {
  selectedCategory: UnitCategory;
  onCategoryChange: (category: UnitCategory) => void;
}

export const CategorySelector: React.FC<CategorySelectorProps> = ({
  selectedCategory,
  onCategoryChange
}) => {
  return (
    <div className="category-selector" role="group" aria-label="Unit category selection">
      <button
        className={`category-button ${selectedCategory === 'length' ? 'active' : ''}`}
        onClick={() => onCategoryChange('length')}
        aria-label="Length unit conversion"
        aria-pressed={selectedCategory === 'length'}
        role="button"
      >
        Length
      </button>
      <button
        className={`category-button ${selectedCategory === 'weight' ? 'active' : ''}`}
        onClick={() => onCategoryChange('weight')}
        aria-label="Weight unit conversion"
        aria-pressed={selectedCategory === 'weight'}
        role="button"
      >
        Weight
      </button>
    </div>
  );
};
