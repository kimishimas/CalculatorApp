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
      name: 'Normal',
      description: 'Standard font and color scheme'
    },
    {
      type: 'digital',
      name: 'Digital',
      description: '7-segment display style design'
    },
    {
      type: 'halloween',
      name: 'Halloween',
      description: 'Halloween-themed decorative design'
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
      <h3 className="theme-settings-title">Theme Settings</h3>
      <p className="theme-settings-description">
        Select your preferred theme. Your selection will be saved automatically.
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
              aria-label={`Select ${option.name} theme`}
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
                  {isSelected && <span className="selected-badge">✓ Selected</span>}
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
