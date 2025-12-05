import React, { useState, useEffect } from 'react';
import { Modal } from '../common/Modal';
import { TaxRateSettings } from './TaxRateSettings';
import { ThemeSettings } from './ThemeSettings';
import { EffectsSettings } from './EffectsSettings';
import { TaxRate, defaultTaxRates } from '../../types';
import { useTheme } from '../../contexts/ThemeContext';
import { getItem, setItem, STORAGE_KEYS } from '../../utils/storage';
import './Settings.css';

export interface SettingsProps {
  isOpen: boolean;
  onClose: () => void;
}

type TabType = 'tax' | 'theme' | 'effects';

export const Settings: React.FC<SettingsProps> = ({ isOpen, onClose }) => {
  const { theme } = useTheme();
  const [activeTab, setActiveTab] = useState<TabType>('tax');
  const [taxRates, setTaxRates] = useState<TaxRate[]>(() => {
    const saved = getItem<TaxRate[]>(STORAGE_KEYS.TAX_RATES);
    return saved && saved.length > 0 ? saved : defaultTaxRates;
  });

  // Save tax rates to LocalStorage whenever they change
  useEffect(() => {
    if (taxRates.length > 0) {
      setItem(STORAGE_KEYS.TAX_RATES, taxRates);
    }
  }, [taxRates]);

  // Handle adding a new tax rate
  const handleAddRate = (rate: TaxRate) => {
    setTaxRates((prev) => [...prev, rate]);
  };

  // Handle editing an existing tax rate
  const handleEditRate = (id: string, updatedRate: TaxRate) => {
    setTaxRates((prev) =>
      prev.map((rate) => (rate.id === id ? updatedRate : rate))
    );
  };

  // Handle deleting a tax rate
  const handleDeleteRate = (id: string) => {
    if (taxRates.length > 1) {
      setTaxRates((prev) => prev.filter((rate) => rate.id !== id));
    }
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Settings" className="settings-modal">
      <div 
        className="settings-container"
        style={{
          '--text-color': theme.colors.buttonText,
          '--bg-color': theme.colors.background,
          '--border-color': theme.colors.secondary,
          '--primary-color': theme.colors.primary,
          '--button-bg': theme.colors.buttonBackground,
        } as React.CSSProperties}
      >
        {/* Tab navigation */}
        <div className="settings-tabs">
          <button
            className={`settings-tab ${activeTab === 'tax' ? 'active' : ''}`}
            onClick={() => setActiveTab('tax')}
            aria-label="Tax rate settings tab"
            aria-selected={activeTab === 'tax'}
            role="tab"
          >
            Tax Rates
          </button>
          <button
            className={`settings-tab ${activeTab === 'theme' ? 'active' : ''}`}
            onClick={() => setActiveTab('theme')}
            aria-label="Theme settings tab"
            aria-selected={activeTab === 'theme'}
            role="tab"
          >
            Theme
          </button>
          <button
            className={`settings-tab ${activeTab === 'effects' ? 'active' : ''}`}
            onClick={() => setActiveTab('effects')}
            aria-label="Effects settings tab"
            aria-selected={activeTab === 'effects'}
            role="tab"
          >
            Effects
          </button>
        </div>

        {/* Tab content */}
        <div className="settings-content" role="tabpanel">
          {activeTab === 'tax' && (
            <TaxRateSettings
              taxRates={taxRates}
              onAddRate={handleAddRate}
              onEditRate={handleEditRate}
              onDeleteRate={handleDeleteRate}
            />
          )}
          {activeTab === 'theme' && <ThemeSettings />}
          {activeTab === 'effects' && <EffectsSettings />}
        </div>
      </div>
    </Modal>
  );
};
