import React, { useCallback } from 'react';
import { useCalculator } from '../../contexts/CalculatorContext';
import { useTheme } from '../../contexts/ThemeContext';
import './EffectsSettings.css';

/**
 * EffectsSettings Component
 * Allows users to manually trigger special effects like the darkness effect
 */
export const EffectsSettings: React.FC = () => {
  const { state, triggerDarknessEffect, clearDarknessEffect } = useCalculator();
  const { theme } = useTheme();

  const handleToggleDarkness = useCallback(() => {
    if (state.darknessEffect.isActive) {
      clearDarknessEffect();
    } else {
      triggerDarknessEffect();
    }
  }, [state.darknessEffect.isActive, triggerDarknessEffect, clearDarknessEffect]);

  const isDarknessAvailable = theme.features?.darknessEffect === true;

  return (
    <div className="effects-settings">
      <h3 className="effects-settings-title">Visual Effects</h3>
      
      <div className="effects-settings-section">
        <div className="effect-item">
          <div className="effect-info">
            <h4 className="effect-name">Darkness Effect</h4>
            <p className="effect-description">
              {isDarknessAvailable 
                ? 'Creates a spotlight effect that follows your cursor. Only available in Halloween theme.'
                : 'This effect is only available when using the Halloween theme. Switch to Halloween theme to enable it.'}
            </p>
          </div>
          
          <button
            className={`effect-toggle ${state.darknessEffect.isActive ? 'active' : ''}`}
            onClick={handleToggleDarkness}
            disabled={!isDarknessAvailable}
            aria-label={state.darknessEffect.isActive ? 'Disable darkness effect' : 'Enable darkness effect'}
            aria-pressed={state.darknessEffect.isActive}
          >
            <span className="toggle-slider"></span>
            <span className="toggle-label">
              {state.darknessEffect.isActive ? 'ON' : 'OFF'}
            </span>
          </button>
        </div>

        {isDarknessAvailable && (
          <div className="effect-hint">
            💡 Tip: The darkness effect also triggers automatically every 8 calculations in Halloween theme!
          </div>
        )}
      </div>
    </div>
  );
};
