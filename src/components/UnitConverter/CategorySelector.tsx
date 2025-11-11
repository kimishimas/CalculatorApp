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
    <div className="category-selector" role="group" aria-label="単位カテゴリ選択">
      <button
        className={`category-button ${selectedCategory === 'length' ? 'active' : ''}`}
        onClick={() => onCategoryChange('length')}
        aria-label="長さの単位変換"
        aria-pressed={selectedCategory === 'length'}
        role="button"
      >
        長さ
      </button>
      <button
        className={`category-button ${selectedCategory === 'weight' ? 'active' : ''}`}
        onClick={() => onCategoryChange('weight')}
        aria-label="重さの単位変換"
        aria-pressed={selectedCategory === 'weight'}
        role="button"
      >
        重さ
      </button>
    </div>
  );
};
