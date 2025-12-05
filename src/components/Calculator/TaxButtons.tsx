import React, { useState, useEffect } from 'react';
import { Button } from '../common/Button';
import { TaxRate, defaultTaxRates } from '../../types';
import { getItem, setItem, STORAGE_KEYS } from '../../utils/storage';
import './TaxButtons.css';

export interface TaxButtonsProps {
  onTaxClick: (rate: number) => void;
  currentTaxMode?: { rate: number; applied: boolean } | null;
}

/**
 * TaxButtons component for applying tax calculations
 * Dynamically generates buttons based on configured tax rates
 * Supports toggling between tax-included and tax-excluded
 */
export const TaxButtons: React.FC<TaxButtonsProps> = ({
  onTaxClick,
  currentTaxMode = null
}) => {
  const [taxRates, setTaxRates] = useState<TaxRate[]>([]);

  // Load tax rates from LocalStorage on mount
  useEffect(() => {
    const savedRates = getItem<TaxRate[]>(STORAGE_KEYS.TAX_RATES);
    if (savedRates && savedRates.length > 0) {
      setTaxRates(savedRates);
    } else {
      // Use default tax rates if none are saved
      setTaxRates(defaultTaxRates);
      setItem(STORAGE_KEYS.TAX_RATES, defaultTaxRates);
    }
  }, []);

  // Check if a specific tax rate is currently active
  const isTaxActive = (rate: number): boolean => {
    return currentTaxMode !== null && currentTaxMode.rate === rate;
  };

  // Get button label with active state indicator
  const getButtonLabel = (taxRate: TaxRate): string => {
    const isActive = isTaxActive(taxRate.rate);
    if (isActive && currentTaxMode?.applied) {
      return `${taxRate.label} ✓`;
    }
    return taxRate.label;
  };

  // Get aria-label for accessibility
  const getAriaLabel = (taxRate: TaxRate): string => {
    const isActive = isTaxActive(taxRate.rate);
    if (isActive && currentTaxMode?.applied) {
      return `${taxRate.label} Applied`;
    }
    return taxRate.label;
  };

  return (
    <div className="tax-buttons">
      <div className="tax-buttons__container">
        {taxRates.map((taxRate) => {
          const isActive = isTaxActive(taxRate.rate);
          
          return (
            <Button
              key={taxRate.id}
              variant="function"
              onClick={() => onTaxClick(taxRate.rate)}
              ariaLabel={getAriaLabel(taxRate)}
              className={`tax-buttons__button ${isActive ? 'tax-buttons__button--active' : ''}`}
            >
              {getButtonLabel(taxRate)}
            </Button>
          );
        })}
      </div>
    </div>
  );
};
