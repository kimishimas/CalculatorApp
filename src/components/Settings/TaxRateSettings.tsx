import React, { useState } from 'react';
import { TaxRate } from '../../types';
import { useTheme } from '../../contexts/ThemeContext';
import './TaxRateSettings.css';

export interface TaxRateSettingsProps {
  taxRates: TaxRate[];
  onAddRate: (rate: TaxRate) => void;
  onEditRate: (id: string, rate: TaxRate) => void;
  onDeleteRate: (id: string) => void;
}

export const TaxRateSettings: React.FC<TaxRateSettingsProps> = ({
  taxRates,
  onAddRate,
  onEditRate,
  onDeleteRate
}) => {
  const { theme } = useTheme();
  const [editingId, setEditingId] = useState<string | null>(null);
  const [newLabel, setNewLabel] = useState('');
  const [newRate, setNewRate] = useState('');
  const [editLabel, setEditLabel] = useState('');
  const [editRate, setEditRate] = useState('');

  // Handle adding a new tax rate
  const handleAdd = () => {
    const rateValue = parseFloat(newRate);
    
    if (!newLabel.trim()) {
      alert('Please enter a label');
      return;
    }
    
    if (isNaN(rateValue) || rateValue < 0 || rateValue > 100) {
      alert('Please enter a valid tax rate (0-100)');
      return;
    }

    const newTaxRate: TaxRate = {
      id: `tax_${Date.now()}`,
      label: newLabel.trim(),
      rate: rateValue
    };

    onAddRate(newTaxRate);
    setNewLabel('');
    setNewRate('');
  };

  // Start editing a tax rate
  const startEdit = (taxRate: TaxRate) => {
    setEditingId(taxRate.id);
    setEditLabel(taxRate.label);
    setEditRate(taxRate.rate.toString());
  };

  // Save edited tax rate
  const saveEdit = (id: string) => {
    const rateValue = parseFloat(editRate);
    
    if (!editLabel.trim()) {
      alert('Please enter a label');
      return;
    }
    
    if (isNaN(rateValue) || rateValue < 0 || rateValue > 100) {
      alert('Please enter a valid tax rate (0-100)');
      return;
    }

    const updatedRate: TaxRate = {
      id,
      label: editLabel.trim(),
      rate: rateValue
    };

    onEditRate(id, updatedRate);
    setEditingId(null);
  };

  // Cancel editing
  const cancelEdit = () => {
    setEditingId(null);
    setEditLabel('');
    setEditRate('');
  };

  // Handle delete with minimum check
  const handleDelete = (id: string) => {
    if (taxRates.length <= 1) {
      alert('At least one tax rate is required');
      return;
    }

    if (confirm('Delete this tax rate?')) {
      onDeleteRate(id);
    }
  };

  return (
    <div 
      className="tax-rate-settings"
      style={{
        '--text-color': theme.colors.buttonText,
        '--bg-color': theme.colors.background,
        '--border-color': theme.colors.secondary,
        '--button-bg': theme.colors.buttonBackground,
        '--button-hover': theme.effects?.buttonHover || 'none',
        '--primary-color': theme.colors.primary,
      } as React.CSSProperties}
    >
      <h3 className="tax-rate-settings-title">Tax Rate Settings</h3>

      {/* Current tax rates list */}
      <div className="tax-rate-list">
        <h4>Current Tax Rates</h4>
        {taxRates.map((taxRate) => (
          <div key={taxRate.id} className="tax-rate-item">
            {editingId === taxRate.id ? (
              // Edit mode
              <div className="tax-rate-edit">
                <input
                  type="text"
                  value={editLabel}
                  onChange={(e) => setEditLabel(e.target.value)}
                  placeholder="Label"
                  className="tax-rate-input"
                  aria-label="Tax rate label"
                />
                <input
                  type="number"
                  value={editRate}
                  onChange={(e) => setEditRate(e.target.value)}
                  placeholder="Tax rate %"
                  min="0"
                  max="100"
                  step="0.1"
                  className="tax-rate-input"
                  aria-label="Tax rate percentage"
                />
                <button
                  onClick={() => saveEdit(taxRate.id)}
                  className="tax-rate-button save-button"
                  aria-label="Save"
                >
                  Save
                </button>
                <button
                  onClick={cancelEdit}
                  className="tax-rate-button cancel-button"
                  aria-label="Cancel"
                >
                  Cancel
                </button>
              </div>
            ) : (
              // Display mode
              <div className="tax-rate-display">
                <span className="tax-rate-info">
                  <strong>{taxRate.label}</strong>: {taxRate.rate}%
                </span>
                <div className="tax-rate-actions">
                  <button
                    onClick={() => startEdit(taxRate)}
                    className="tax-rate-button edit-button"
                    aria-label={`Edit ${taxRate.label}`}
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => handleDelete(taxRate.id)}
                    className="tax-rate-button delete-button"
                    aria-label={`Delete ${taxRate.label}`}
                    disabled={taxRates.length <= 1}
                  >
                    Delete
                  </button>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Add new tax rate form */}
      <div className="tax-rate-add">
        <h4>Add New Tax Rate</h4>
        <div className="tax-rate-form">
          <input
            type="text"
            value={newLabel}
            onChange={(e) => setNewLabel(e.target.value)}
            placeholder="Label (e.g., Tax 8%)"
            className="tax-rate-input"
            aria-label="New tax rate label"
          />
          <input
            type="number"
            value={newRate}
            onChange={(e) => setNewRate(e.target.value)}
            placeholder="Tax rate %"
            min="0"
            max="100"
            step="0.1"
            className="tax-rate-input"
            aria-label="New tax rate percentage"
          />
          <button
            onClick={handleAdd}
            className="tax-rate-button add-button"
            aria-label="Add tax rate"
          >
            Add
          </button>
        </div>
      </div>
    </div>
  );
};
