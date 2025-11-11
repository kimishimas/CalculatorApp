import React from 'react';
import { useTheme } from '../../contexts/ThemeContext';
import './Button.css';

export type ButtonVariant = 'digit' | 'operator' | 'function' | 'equals';

export interface ButtonProps {
  children: React.ReactNode;
  onClick: () => void;
  variant?: ButtonVariant;
  className?: string;
  disabled?: boolean;
  ariaLabel?: string;
}

/**
 * Button component with theme support and multiple variants
 * Supports digit, operator, function, and equals button styles
 */
export const Button: React.FC<ButtonProps> = ({
  children,
  onClick,
  variant = 'digit',
  className = '',
  disabled = false,
  ariaLabel
}) => {
  const { theme } = useTheme();

  const handleClick = () => {
    if (!disabled) {
      onClick();
    }
  };

  const buttonClasses = `
    calculator-button 
    calculator-button--${variant}
    ${disabled ? 'calculator-button--disabled' : ''}
    ${className}
  `.trim();

  return (
    <button
      className={buttonClasses}
      onClick={handleClick}
      disabled={disabled}
      aria-label={ariaLabel || (typeof children === 'string' ? children : undefined)}
      style={{
        '--button-text-color': theme.colors.buttonText,
        '--button-bg-color': variant === 'operator' || variant === 'equals' 
          ? theme.colors.operatorBackground 
          : theme.colors.buttonBackground,
        '--button-hover-effect': theme.effects?.buttonHover || 'brightness(1.1)',
        '--button-active-effect': theme.effects?.buttonActive || 'brightness(0.9)',
        '--button-font': theme.fonts.button,
      } as React.CSSProperties}
    >
      {children}
    </button>
  );
};
