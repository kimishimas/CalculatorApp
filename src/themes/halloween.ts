import { Theme } from '../types';

export const halloweenTheme: Theme = {
  name: 'halloween',
  colors: {
    primary: '#ff8833', // Brighter orange for better contrast (improved from #ff6600)
    secondary: '#ff6600', // Original orange as secondary
    background: '#1a0a2e', // Dark purple background
    display: '#0f0519', // Very dark purple display
    buttonText: '#ffaa55', // Lighter orange text for WCAG AA compliance (improved from #ff6600)
    buttonBackground: '#3d2b5e', // Lighter purple background for better contrast (improved from #2d1b4e)
    operatorBackground: '#5a3c7d' // Lighter purple for operators (improved from #4a2c6d)
  },
  fonts: {
    display: '"Creepster", "Nosifer", cursive, monospace',
    button: '"Creepster", cursive, sans-serif'
  },
  effects: {
    buttonHover: '0 0 15px #ff8833, 0 0 30px #ff8833',
    buttonActive: '0 0 25px #ff8833, inset 0 0 15px #ff6600',
    animations: 'flicker 2s ease-in-out infinite'
  },
  features: {
    darknessEffect: true
  }
};
