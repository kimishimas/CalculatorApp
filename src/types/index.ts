// ============================================================================
// Theme Types
// ============================================================================

export type ThemeType = 'digital' | 'normal' | 'halloween';

export interface Theme {
  name: ThemeType;
  colors: {
    primary: string;
    secondary: string;
    background: string;
    display: string;
    buttonText: string;
    buttonBackground: string;
    operatorBackground: string;
  };
  fonts: {
    display: string;
    button: string;
  };
  effects?: {
    buttonHover?: string;
    buttonActive?: string;
    animations?: string;
  };
  features?: {
    darknessEffect?: boolean;
  };
}

// ============================================================================
// Tax Rate Types
// ============================================================================

export interface TaxRate {
  id: string;
  label: string;
  rate: number; // Percentage (e.g., 8, 10)
}

// ============================================================================
// Calculator Types
// ============================================================================

export type Operation = 'add' | 'subtract' | 'multiply' | 'divide';

export interface TaxMode {
  rate: number;
  applied: boolean;
}

export interface DarknessEffectState {
  isActive: boolean;
  calculationCount: number;
}

export interface CalculatorState {
  display: string;
  currentValue: number;
  previousValue: number;
  operation: Operation | null;
  isNewInput: boolean;
  cursorPosition: number;
  taxMode: TaxMode | null;
  darknessEffect: DarknessEffectState;
}

export interface CalculatorActions {
  inputDigit: (digit: string) => void;
  inputDecimal: () => void;
  performOperation: (operation: Operation) => void;
  calculate: () => void;
  clear: () => void;
  backspace: () => void;
  applyTax: (rate: number) => void;
  moveCursor: (direction: 'left' | 'right') => void;
  insertAtCursor: (value: string) => void;
}

// ============================================================================
// History Types
// ============================================================================

export type HistoryEntryType = 'calculation' | 'tax' | 'conversion';

export interface HistoryEntry {
  id: string;
  type: HistoryEntryType;
  expression: string;
  result: string;
  timestamp: number;
}

export interface HistoryActions {
  addEntry: (entry: Omit<HistoryEntry, 'id' | 'timestamp'>) => void;
  clearHistory: () => void;
  deleteEntry: (id: string) => void;
  getHistory: () => HistoryEntry[];
}

// ============================================================================
// Unit Conversion Types
// ============================================================================

export type UnitCategory = 'length' | 'weight';

export interface UnitDefinition {
  name: string;
  symbol: string;
  toBase: (value: number) => number;
  fromBase: (value: number) => number;
}

export interface UnitCategoryDefinition {
  name: string;
  baseUnit: string;
  units: Record<string, UnitDefinition>;
}

export interface ConversionState {
  category: UnitCategory;
  fromUnit: string;
  toUnit: string;
  value: number;
  result: number;
}

export interface UnitConverterActions {
  setCategory: (category: UnitCategory) => void;
  setFromUnit: (unit: string) => void;
  setToUnit: (unit: string) => void;
  setValue: (value: number) => void;
  convert: () => number;
}

// ============================================================================
// Error Types
// ============================================================================

export type CalculatorError = 
  | 'DIVISION_BY_ZERO'
  | 'INVALID_INPUT'
  | 'OVERFLOW'
  | 'CONVERSION_ERROR';

export interface ErrorState {
  hasError: boolean;
  errorType: CalculatorError | null;
  errorMessage: string;
}

// ============================================================================
// Storage Types
// ============================================================================

export interface StorageSchema {
  theme: ThemeType;
  history: HistoryEntry[];
  taxRates: TaxRate[];
  settings: {
    maxHistoryEntries: number;
  };
}

export const STORAGE_KEYS = {
  THEME: 'calculator_theme',
  HISTORY: 'calculator_history',
  TAX_RATES: 'calculator_tax_rates',
  SETTINGS: 'calculator_settings'
} as const;

// ============================================================================
// Unit Definitions (Length and Weight Units)
// ============================================================================

export const lengthUnits: UnitCategoryDefinition = {
  name: 'Length',
  baseUnit: 'm',
  units: {
    m: { 
      name: 'Meter', 
      symbol: 'm', 
      toBase: (v) => v, 
      fromBase: (v) => v 
    },
    km: { 
      name: 'Kilometer', 
      symbol: 'km', 
      toBase: (v) => v * 1000, 
      fromBase: (v) => v / 1000 
    },
    cm: { 
      name: 'Centimeter', 
      symbol: 'cm', 
      toBase: (v) => v / 100, 
      fromBase: (v) => v * 100 
    },
    ft: { 
      name: 'Foot', 
      symbol: 'ft', 
      toBase: (v) => v * 0.3048, 
      fromBase: (v) => v / 0.3048 
    },
    in: { 
      name: 'Inch', 
      symbol: 'in', 
      toBase: (v) => v * 0.0254, 
      fromBase: (v) => v / 0.0254 
    }
  }
};

export const weightUnits: UnitCategoryDefinition = {
  name: 'Weight',
  baseUnit: 'kg',
  units: {
    kg: { 
      name: 'Kilogram', 
      symbol: 'kg', 
      toBase: (v) => v, 
      fromBase: (v) => v 
    },
    g: { 
      name: 'Gram', 
      symbol: 'g', 
      toBase: (v) => v / 1000, 
      fromBase: (v) => v * 1000 
    },
    lb: { 
      name: 'Pound', 
      symbol: 'lb', 
      toBase: (v) => v * 0.453592, 
      fromBase: (v) => v / 0.453592 
    },
    oz: { 
      name: 'Ounce', 
      symbol: 'oz', 
      toBase: (v) => v * 0.0283495, 
      fromBase: (v) => v / 0.0283495 
    }
  }
};

// ============================================================================
// Default Values
// ============================================================================

export const defaultTaxRates: TaxRate[] = [
  { id: 'tax1', label: 'Tax 8%', rate: 8 },
  { id: 'tax2', label: 'Tax 10%', rate: 10 }
];

// ============================================================================
// Component Props Types
// ============================================================================

export interface CalculatorProps {
  theme: Theme;
}

export interface ClockProps {
  theme: Theme;
}

export interface UnitConverterProps {
  theme: Theme;
}

export interface HistoryProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectEntry: (entry: HistoryEntry) => void;
}

export interface ThemeSelectorProps {
  currentTheme: ThemeType;
  onThemeChange: (theme: ThemeType) => void;
}

export interface SettingsProps {
  isOpen: boolean;
  onClose: () => void;
}

export interface TaxRateSettingsProps {
  taxRates: TaxRate[];
  onAddRate: (rate: TaxRate) => void;
  onEditRate: (id: string, rate: TaxRate) => void;
  onDeleteRate: (id: string) => void;
}

export interface HistoryPanelProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectEntry: (entry: HistoryEntry) => void;
  onClearHistory: () => void;
}
