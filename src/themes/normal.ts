import { Theme } from '../types';

export const normalTheme: Theme = {
  name: 'normal',
  colors: {
    primary: '#2c3e50',
    secondary: '#34495e',
    background: '#ecf0f1',
    display: '#ffffff',
    buttonText: '#2c3e50',
    buttonBackground: '#bdc3c7',
    operatorBackground: '#3498db'
  },
  fonts: {
    display: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
    button: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif'
  },
  effects: {
    buttonHover: '0 2px 8px rgba(0, 0, 0, 0.15)',
    buttonActive: 'inset 0 2px 4px rgba(0, 0, 0, 0.2)',
    animations: 'none'
  },
  features: {
    darknessEffect: false
  }
};
