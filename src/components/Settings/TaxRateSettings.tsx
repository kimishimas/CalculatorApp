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
      alert('ラベルを入力してください');
      return;
    }
    
    if (isNaN(rateValue) || rateValue < 0 || rateValue > 100) {
      alert('有効な税率（0-100）を入力してください');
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
      alert('ラベルを入力してください');
      return;
    }
    
    if (isNaN(rateValue) || rateValue < 0 || rateValue > 100) {
      alert('有効な税率（0-100）を入力してください');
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
      alert('最低1つの税率が必要です');
      return;
    }

    if (confirm('この税率を削除しますか？')) {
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
      <h3 className="tax-rate-settings-title">税率設定</h3>

      {/* Current tax rates list */}
      <div className="tax-rate-list">
        <h4>現在の税率</h4>
        {taxRates.map((taxRate) => (
          <div key={taxRate.id} className="tax-rate-item">
            {editingId === taxRate.id ? (
              // Edit mode
              <div className="tax-rate-edit">
                <input
                  type="text"
                  value={editLabel}
                  onChange={(e) => setEditLabel(e.target.value)}
                  placeholder="ラベル"
                  className="tax-rate-input"
                  aria-label="税率ラベル"
                />
                <input
                  type="number"
                  value={editRate}
                  onChange={(e) => setEditRate(e.target.value)}
                  placeholder="税率 %"
                  min="0"
                  max="100"
                  step="0.1"
                  className="tax-rate-input"
                  aria-label="税率パーセンテージ"
                />
                <button
                  onClick={() => saveEdit(taxRate.id)}
                  className="tax-rate-button save-button"
                  aria-label="保存"
                >
                  保存
                </button>
                <button
                  onClick={cancelEdit}
                  className="tax-rate-button cancel-button"
                  aria-label="キャンセル"
                >
                  キャンセル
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
                    aria-label={`${taxRate.label}を編集`}
                  >
                    編集
                  </button>
                  <button
                    onClick={() => handleDelete(taxRate.id)}
                    className="tax-rate-button delete-button"
                    aria-label={`${taxRate.label}を削除`}
                    disabled={taxRates.length <= 1}
                  >
                    削除
                  </button>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Add new tax rate form */}
      <div className="tax-rate-add">
        <h4>新しい税率を追加</h4>
        <div className="tax-rate-form">
          <input
            type="text"
            value={newLabel}
            onChange={(e) => setNewLabel(e.target.value)}
            placeholder="ラベル（例：税 8%）"
            className="tax-rate-input"
            aria-label="新しい税率のラベル"
          />
          <input
            type="number"
            value={newRate}
            onChange={(e) => setNewRate(e.target.value)}
            placeholder="税率 %"
            min="0"
            max="100"
            step="0.1"
            className="tax-rate-input"
            aria-label="新しい税率のパーセンテージ"
          />
          <button
            onClick={handleAdd}
            className="tax-rate-button add-button"
            aria-label="税率を追加"
          >
            追加
          </button>
        </div>
      </div>
    </div>
  );
};
