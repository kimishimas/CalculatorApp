import React from 'react';
import { ThemeType } from '../../types';
import { useTheme } from '../../contexts/ThemeContext';
import { themes } from '../../themes';
import './ThemeSettings.css';

export const ThemeSettings: React.FC = () => {
  const { themeType, setTheme, theme } = useTheme();

  const themeOptions: Array<{ type: ThemeType; name: string; description: string }> = [
    {
      type: 'normal',
      name: '通常',
      description: '標準的なフォントとカラースキーム'
    },
    {
      type: 'digital',
      name: 'デジタル',
      description: '7セグメントディスプレイ風のデザイン'
    },
    {
      type: 'halloween',
      name: 'ハロウィン',
      description: 'ハロウィンをイメージした装飾的なデザイン'
    }
  ];

  const handleThemeChange = (newTheme: ThemeType) => {
    setTheme(newTheme);
  };

  return (
    <div 
      className="theme-settings"
      style={{
        '--text-color': theme.colors.buttonText,
        '--bg-color': theme.colors.background,
        '--border-color': theme.colors.secondary,
      } as React.CSSProperties}
    >
      <h3 className="theme-settings-title">テーマ設定</h3>
      <p className="theme-settings-description">
        お好みのテーマを選択してください。選択したテーマは自動的に保存されます。
      </p>

      <div className="theme-options">
        {themeOptions.map((option) => {
          const optionTheme = themes[option.type];
          const isSelected = themeType === option.type;

          return (
            <div
              key={option.type}
              className={`theme-option ${isSelected ? 'selected' : ''}`}
              onClick={() => handleThemeChange(option.type)}
              role="button"
              tabIndex={0}
              aria-label={`${option.name}テーマを選択`}
              aria-pressed={isSelected}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  handleThemeChange(option.type);
                }
              }}
            >
              {/* Theme preview */}
              <div 
                className="theme-preview"
                style={{
                  backgroundColor: optionTheme.colors.background,
                  border: `2px solid ${isSelected ? optionTheme.colors.primary : optionTheme.colors.secondary}`,
                }}
              >
                <div 
                  className="theme-preview-display"
                  style={{
                    backgroundColor: optionTheme.colors.display,
                    color: optionTheme.colors.primary,
                    fontFamily: optionTheme.fonts.display,
                  }}
                >
                  123.45
                </div>
                <div className="theme-preview-buttons">
                  <div 
                    className="theme-preview-button"
                    style={{
                      backgroundColor: optionTheme.colors.buttonBackground,
                      color: optionTheme.colors.buttonText,
                    }}
                  >
                    7
                  </div>
                  <div 
                    className="theme-preview-button"
                    style={{
                      backgroundColor: optionTheme.colors.buttonBackground,
                      color: optionTheme.colors.buttonText,
                    }}
                  >
                    8
                  </div>
                  <div 
                    className="theme-preview-button operator"
                    style={{
                      backgroundColor: optionTheme.colors.operatorBackground,
                      color: optionTheme.colors.buttonText,
                    }}
                  >
                    +
                  </div>
                </div>
              </div>

              {/* Theme info */}
              <div className="theme-info">
                <h4 className="theme-name">
                  {option.name}
                  {isSelected && <span className="selected-badge">✓ 選択中</span>}
                </h4>
                <p className="theme-description">{option.description}</p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
