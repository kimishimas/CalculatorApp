import { Theme } from '../types';

export const digitalTheme: Theme = {
  name: 'digital',
  colors: {
    primary: '#00ff41', // Bright green - good contrast on dark background
    secondary: '#00cc33', // Slightly darker green for secondary elements
    background: '#0a0e0a', // Very dark background
    display: '#001a00', // Dark green display background
    buttonText: '#00ff41', // Bright green text - WCAG AAA compliant on dark backgrounds
    buttonBackground: '#1a3d1a', // Darker green background for better contrast (improved from #1a2e1a)
    operatorBackground: '#2a5d2a' // Medium green for operators (improved from #2a4e2a)
  },
  fonts: {
    display: '"Courier New", "Lucida Console", monospace',
    button: '"Courier New", monospace'
  },
  effects: {
    buttonHover: '0 0 10px #00ff41',
    buttonActive: '0 0 20px #00ff41, inset 0 0 10px #008f11',
    animations: 'glow 1.5s ease-in-out infinite alternate'
  },
  features: {
    darknessEffect: false
  }
};
