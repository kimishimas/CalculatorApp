# データモデル定義

## 型定義

### Theme型

```typescript
type ThemeType = 'digital' | 'normal' | 'halloween';

interface Theme {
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
}
```

### 税率設定

```typescript
interface TaxRate {
  id: string;
  label: string;
  rate: number; // パーセンテージ（例: 8, 10）
}

// デフォルト税率
const defaultTaxRates: TaxRate[] = [
  { id: 'tax1', label: '税 8%', rate: 8 },
  { id: 'tax2', label: '税 10%', rate: 10 }
];
```

### 計算状態

```typescript
interface CalculatorState {
  display: string;
  currentValue: number;
  previousValue: number;
  operation: Operation | null;
  isNewInput: boolean;
  cursorPosition: number;
  taxMode: TaxMode;
}

type Operation = 'add' | 'subtract' | 'multiply' | 'divide';

type TaxMode = {
  rate: number;
  applied: boolean;
} | null;
```

### 履歴エントリー

```typescript
interface HistoryEntry {
  id: string;
  type: 'calculation' | 'tax' | 'conversion';
  expression: string;
  result: string;
  timestamp: number;
}
```

### 単位変換定義

```typescript
interface UnitDefinition {
  name: string;
  symbol: string;
  toBase: (value: number) => number;
  fromBase: (value: number) => number;
}

interface UnitCategory {
  name: string;
  baseUnit: string;
  units: Record<string, UnitDefinition>;
}

// 長さの単位
const lengthUnits: UnitCategory = {
  name: '長さ',
  baseUnit: 'm',
  units: {
    m: {
      name: 'メートル',
      symbol: 'm',
      toBase: (v) => v,
      fromBase: (v) => v
    },
    km: {
      name: 'キロメートル',
      symbol: 'km',
      toBase: (v) => v * 1000,
      fromBase: (v) => v / 1000
    },
    cm: {
      name: 'センチメートル',
      symbol: 'cm',
      toBase: (v) => v / 100,
      fromBase: (v) => v * 100
    },
    ft: {
      name: 'フィート',
      symbol: 'ft',
      toBase: (v) => v * 0.3048,
      fromBase: (v) => v / 0.3048
    },
    in: {
      name: 'インチ',
      symbol: 'in',
      toBase: (v) => v * 0.0254,
      fromBase: (v) => v / 0.0254
    }
  }
};

// 重さの単位
const weightUnits: UnitCategory = {
  name: '重さ',
  baseUnit: 'kg',
  units: {
    kg: {
      name: 'キログラム',
      symbol: 'kg',
      toBase: (v) => v,
      fromBase: (v) => v
    },
    g: {
      name: 'グラム',
      symbol: 'g',
      toBase: (v) => v / 1000,
      fromBase: (v) => v * 1000
    },
    lb: {
      name: 'ポンド',
      symbol: 'lb',
      toBase: (v) => v * 0.453592,
      fromBase: (v) => v / 0.453592
    },
    oz: {
      name: 'オンス',
      symbol: 'oz',
      toBase: (v) => v * 0.0283495,
      fromBase: (v) => v / 0.0283495
    }
  }
};
```

### 単位変換状態

```typescript
interface ConversionState {
  category: 'length' | 'weight';
  fromUnit: string;
  toUnit: string;
  value: number;
  result: number;
}
```

### エラー状態

```typescript
type CalculatorError = 
  | 'DIVISION_BY_ZERO'
  | 'INVALID_INPUT'
  | 'OVERFLOW'
  | 'CONVERSION_ERROR';

interface ErrorState {
  hasError: boolean;
  errorType: CalculatorError | null;
  errorMessage: string;
}
```

## Context値の型定義

### CalculatorContext

```typescript
interface CalculatorContextValue {
  state: CalculatorState;
  actions: {
    inputDigit: (digit: string) => void;
    inputDecimal: () => void;
    performOperation: (operation: Operation) => void;
    calculate: () => void;
    clear: () => void;
    backspace: () => void;
    applyTax: (rate: number) => void;
    moveCursor: (direction: 'left' | 'right') => void;
    insertAtCursor: (value: string) => void;
  };
}
```

### ThemeContext

```typescript
interface ThemeContextValue {
  theme: Theme;
  themeType: ThemeType;
  setTheme: (theme: ThemeType) => void;
}
```

### HistoryContext

```typescript
interface HistoryContextValue {
  history: HistoryEntry[];
  actions: {
    addEntry: (entry: Omit<HistoryEntry, 'id' | 'timestamp'>) => void;
    deleteEntry: (id: string) => void;
    clearHistory: () => void;
    getHistory: () => HistoryEntry[];
  };
}
```

## LocalStorageスキーマ

```typescript
interface StorageSchema {
  theme: ThemeType;
  history: HistoryEntry[];
  taxRates: TaxRate[];
  settings: {
    maxHistoryEntries: number;
  };
}

const STORAGE_KEYS = {
  THEME: 'calculator_theme',
  HISTORY: 'calculator_history',
  TAX_RATES: 'calculator_tax_rates',
  SETTINGS: 'calculator_settings'
} as const;
```

## コンポーネントProps型定義

### Calculator

```typescript
interface CalculatorProps {
  theme: Theme;
}
```

### Clock

```typescript
interface ClockProps {
  theme: Theme;
}
```

### UnitConverter

```typescript
interface UnitConverterProps {
  theme: Theme;
}
```

### HistoryPanel

```typescript
interface HistoryPanelProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectEntry: (entry: HistoryEntry) => void;
}
```

### Settings

```typescript
interface SettingsProps {
  isOpen: boolean;
  onClose: () => void;
}
```

### TaxRateSettings

```typescript
interface TaxRateSettingsProps {
  taxRates: TaxRate[];
  onAddRate: (rate: TaxRate) => void;
  onEditRate: (id: string, rate: TaxRate) => void;
  onDeleteRate: (id: string) => void;
}
```

### ThemeSelector

```typescript
interface ThemeSelectorProps {
  currentTheme: ThemeType;
  onThemeChange: (theme: ThemeType) => void;
}
```
