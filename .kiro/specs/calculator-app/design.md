# 設計書

## 概要

この電卓アプリケーションは、基本的な算術演算に加えて、税率計算、単位変換、時計モード、カスタマイズ可能なテーマ、計算履歴などの拡張機能を提供するWebアプリケーションです。React + TypeScriptで構築し、モダンなコンポーネントベースのアーキテクチャを採用します。

### 技術スタック

- **フロントエンド**: React 18+ with TypeScript
- **状態管理**: React Context API + useReducer
- **スタイリング**: CSS Modules または Styled Components
- **ストレージ**: LocalStorage（設定と履歴の永続化）
- **ビルドツール**: Vite

## アーキテクチャ

### アプリケーション構造

```
src/
├── components/           # UIコンポーネント
│   ├── Calculator/      # 電卓モード
│   ├── Clock/           # 時計モード
│   ├── UnitConverter/   # 単位変換
│   ├── HistoryPanel/    # 履歴パネル
│   ├── Settings/        # 設定画面
│   │   ├── TaxRateSettings.tsx
│   │   ├── ThemeSettings.tsx
│   │   └── GeneralSettings.tsx
│   ├── ThemeSelector/   # テーマ選択
│   └── common/          # 共通コンポーネント（Modal、Button等）
├── contexts/            # React Context
│   ├── CalculatorContext.tsx
│   ├── ThemeContext.tsx
│   └── HistoryContext.tsx
├── hooks/               # カスタムフック
│   ├── useCalculator.ts
│   ├── useTheme.ts
│   ├── useHistory.ts
│   └── useUnitConverter.ts
├── utils/               # ユーティリティ関数
│   ├── calculator.ts    # 計算ロジック
│   ├── taxCalculator.ts # 税計算
│   ├── unitConverter.ts # 単位変換
│   └── storage.ts       # LocalStorage操作
├── types/               # TypeScript型定義
│   └── index.ts
├── themes/              # テーマ定義
│   ├── digital.ts
│   ├── normal.ts
│   └── halloween.ts
└── App.tsx
```

### 状態管理設計

アプリケーション全体の状態を以下の3つのContextで管理します：

1. **CalculatorContext**: 計算状態、現在のモード
2. **ThemeContext**: 選択されたテーマ
3. **HistoryContext**: 計算履歴

## コンポーネントとインターフェース

### 主要コンポーネント

#### 1. App Component
- アプリケーションのルートコンポーネント
- 各Contextプロバイダーでラップ
- モード切り替え（電卓/時計/単位変換）を管理
- ヘッダーに設定ボタンと履歴ボタンを配置
- モーダル/サイドパネルで設定画面と履歴画面を表示

#### 2. Calculator Component
```typescript
interface CalculatorProps {
  theme: Theme;
}

// 子コンポーネント
- Display: 計算結果と入力を表示
- Keypad: 数字と演算子ボタン
- TaxButtons: 税率ボタン群
- FunctionButtons: クリア、削除、履歴ボタン
```

#### 3. Clock Component
```typescript
interface ClockProps {
  theme: Theme;
}

// 機能
- 現在時刻をリアルタイム表示（1秒ごとに更新）
- 日付表示
- テーマに応じたスタイリング
```

#### 4. UnitConverter Component
```typescript
interface UnitConverterProps {
  theme: Theme;
}

interface ConversionState {
  category: 'length' | 'weight';
  fromUnit: string;
  toUnit: string;
  value: number;
  result: number;
}

// 子コンポーネント
- CategorySelector: 長さ/重さの選択
- UnitSelector: 単位選択ドロップダウン
- ConversionDisplay: 変換結果表示
```

#### 5. History Component
```typescript
interface HistoryProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectEntry: (entry: HistoryEntry) => void;
}

interface HistoryEntry {
  id: string;
  type: 'calculation' | 'tax' | 'conversion';
  expression: string;
  result: string;
  timestamp: number;
}
```

#### 6. ThemeSelector Component
```typescript
interface ThemeSelectorProps {
  currentTheme: ThemeType;
  onThemeChange: (theme: ThemeType) => void;
}

type ThemeType = 'digital' | 'normal' | 'halloween';
```

#### 7. Settings Component
```typescript
interface SettingsProps {
  isOpen: boolean;
  onClose: () => void;
}

// 子コンポーネント
- TaxRateSettings: 税率の追加・編集・削除
- ThemeSettings: テーマ選択
- GeneralSettings: その他の設定（履歴保存件数など）
```

#### 8. TaxRateSettings Component
```typescript
interface TaxRateSettingsProps {
  taxRates: TaxRate[];
  onAddRate: (rate: TaxRate) => void;
  onEditRate: (id: string, rate: TaxRate) => void;
  onDeleteRate: (id: string) => void;
}

// 機能
- 現在の税率リストを表示
- 新しい税率を追加（ラベルと税率％を入力）
- 既存の税率を編集
- 税率を削除（最低1つは残す）
- 変更を保存してLocalStorageに永続化
```

#### 9. HistoryPanel Component
```typescript
interface HistoryPanelProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectEntry: (entry: HistoryEntry) => void;
  onClearHistory: () => void;
}

// 機能
- 履歴エントリーをリスト表示（新しい順）
- 各エントリーに計算式、結果、タイムスタンプを表示
- エントリークリックで電卓に読み込み
- 個別削除ボタン
- 全削除ボタン
- 検索/フィルター機能（オプション）
```

### カスタムフック

#### useCalculator
```typescript
interface CalculatorState {
  display: string;
  currentValue: number;
  previousValue: number;
  operation: Operation | null;
  isNewInput: boolean;
  cursorPosition: number;
  taxMode: TaxMode;
  darknessEffect: DarknessEffectState;
}

type Operation = 'add' | 'subtract' | 'multiply' | 'divide';
type TaxMode = { rate: number; applied: boolean } | null;

interface DarknessEffectState {
  isActive: boolean;
  calculationCount: number; // 計算回数のカウンター
}

interface CalculatorActions {
  inputDigit: (digit: string) => void;
  inputDecimal: () => void;
  performOperation: (operation: Operation) => void;
  calculate: () => void;
  clear: () => void;
  backspace: () => void;
  applyTax: (rate: number) => void;
  moveCursor: (direction: 'left' | 'right') => void;
  insertAtCursor: (value: string) => void;
  clearDarknessEffect: () => void; // 暗闇エフェクトを解除
}
```

#### useHistory
```typescript
interface HistoryActions {
  addEntry: (entry: Omit<HistoryEntry, 'id' | 'timestamp'>) => void;
  clearHistory: () => void;
  getHistory: () => HistoryEntry[];
}
```

#### useUnitConverter
```typescript
interface UnitConverterActions {
  setCategory: (category: 'length' | 'weight') => void;
  setFromUnit: (unit: string) => void;
  setToUnit: (unit: string) => void;
  setValue: (value: number) => void;
  convert: () => number;
}
```

## データモデル

### Theme型定義
```typescript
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
  features?: {
    darknessEffect?: boolean; // Halloween専用: 暗闇エフェクトの有効化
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
    m: { name: 'メートル', symbol: 'm', toBase: (v) => v, fromBase: (v) => v },
    km: { name: 'キロメートル', symbol: 'km', toBase: (v) => v * 1000, fromBase: (v) => v / 1000 },
    cm: { name: 'センチメートル', symbol: 'cm', toBase: (v) => v / 100, fromBase: (v) => v * 100 },
    ft: { name: 'フィート', symbol: 'ft', toBase: (v) => v * 0.3048, fromBase: (v) => v / 0.3048 },
    in: { name: 'インチ', symbol: 'in', toBase: (v) => v * 0.0254, fromBase: (v) => v / 0.0254 }
  }
};

// 重さの単位
const weightUnits: UnitCategory = {
  name: '重さ',
  baseUnit: 'kg',
  units: {
    kg: { name: 'キログラム', symbol: 'kg', toBase: (v) => v, fromBase: (v) => v },
    g: { name: 'グラム', symbol: 'g', toBase: (v) => v / 1000, fromBase: (v) => v * 1000 },
    lb: { name: 'ポンド', symbol: 'lb', toBase: (v) => v * 0.453592, fromBase: (v) => v / 0.453592 },
    oz: { name: 'オンス', symbol: 'oz', toBase: (v) => v * 0.0283495, fromBase: (v) => v / 0.0283495 }
  }
};
```

## エラーハンドリング

### エラータイプ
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

### エラー処理戦略

1. **ゼロ除算**: "エラー: 0で割れません" を表示し、クリアを促す
2. **無効な入力**: 入力を無視し、現在の状態を維持
3. **オーバーフロー**: "エラー: 数値が大きすぎます" を表示
4. **変換エラー**: "変換できません" を表示し、入力をリセット

## テスト戦略

### ユニットテスト
- 計算ロジック（calculator.ts）
  - 四則演算の正確性
  - エッジケース（ゼロ除算、大きな数値）
- 税計算（taxCalculator.ts）
  - 税込み/税抜き計算の正確性
  - 複数税率の処理
- 単位変換（unitConverter.ts）
  - 各単位間の変換精度
  - 双方向変換の一貫性

### コンポーネントテスト
- Calculator Component
  - ボタンクリックによる入力
  - 計算結果の表示
  - キーボード入力の処理
- History Component
  - 履歴の追加と表示
  - 履歴からの読み込み
- ThemeSelector Component
  - テーマ切り替え
  - テーマの永続化

### 統合テスト
- エンドツーエンドの計算フロー
- モード切り替え（電卓 ↔ 時計 ↔ 単位変換）
- 履歴機能と計算の統合
- テーマ適用の一貫性

## 実装の詳細

### LocalStorageスキーマ
```typescript
interface StorageSchema {
  theme: ThemeType;
  history: HistoryEntry[];
  taxRates: TaxRate[];
  settings: {
    maxHistoryEntries: number;
  };
}

// キー名
const STORAGE_KEYS = {
  THEME: 'calculator_theme',
  HISTORY: 'calculator_history',
  TAX_RATES: 'calculator_tax_rates',
  SETTINGS: 'calculator_settings'
};
```

### キーボードショートカット
- 数字キー (0-9): 数字入力
- 演算子 (+, -, *, /): 演算子入力
- Enter または =: 計算実行
- Escape または C: クリア
- Backspace: 1文字削除
- 矢印キー (←, →): カーソル移動
- Tab: モード切り替え

### レスポンシブデザイン
- デスクトップ (>768px): 横長レイアウト、サイドパネルで履歴・設定表示
- タブレット (768px-480px): 縦長レイアウト、モーダルで履歴・設定表示
- モバイル (<480px): フルスクリーン、ボタンサイズ最適化、フルスクリーンモーダル

### UI/UXフロー

#### 設定画面へのアクセス
1. ヘッダーの設定アイコン（⚙️）をクリック
2. 設定パネル/モーダルが開く
3. タブで「税率設定」「テーマ」「一般設定」を切り替え
4. 変更を保存または閉じる

#### 履歴画面へのアクセス
1. ヘッダーの履歴アイコン（📋）をクリック
2. 履歴パネル/モーダルが開く
3. 履歴エントリーをクリックして電卓に読み込み
4. 個別削除または全削除が可能
5. 閉じるボタンで戻る

### パフォーマンス最適化
- React.memo でコンポーネントの不要な再レンダリングを防止
- useCallback で関数の再生成を防止
- useMemo で計算結果のキャッシュ
- 時計モードの更新は requestAnimationFrame を使用
- 履歴は最新20件に制限（古いものは自動削除）

### アクセシビリティ
- すべてのボタンに適切な aria-label
- キーボードナビゲーション対応
- フォーカス表示の明確化
- スクリーンリーダー対応
- 十分なコントラスト比（WCAG AA準拠）

### ハロウィンテーマ専用機能: 暗闇エフェクト

#### 概要
Halloweenテーマ選択時のみ、8回に1回の確率で計算結果表示時に「暗闇エフェクト」が発動します。画面全体が暗転し、マウスカーソル周辺のみがライトアップされて表示が見える演出です。

#### 実装詳細

##### 発動条件
- Halloweenテーマが選択されている
- 計算実行（=キーまたはイコールボタン）時
- 計算回数カウンターが8の倍数の時（8回に1回）

##### エフェクトの動作
1. **暗転レイヤー**: 画面全体を覆う半透明の黒いオーバーレイ（z-index高め）
2. **ライトアップ効果**: 
   - マウスカーソル位置を中心とした円形のradial-gradient
   - 中心から外側に向かって透明度が増加（中心: 完全透明、外側: 完全不透明）
   - ライト半径: 約150px
3. **マウス追従**: mousemoveイベントでカーソル位置を追跡し、ライト位置を更新
4. **解除条件**: 
   - 数字キー（0-9）入力
   - 演算子キー（+, -, *, /）入力
   - クリアボタン
   - バックスペース

##### CSS実装例
```css
.darkness-overlay {
  position: fixed;
  top: 0;
  left: 0;
  width: 100vw;
  height: 100vh;
  background: radial-gradient(
    circle at var(--mouse-x) var(--mouse-y),
    transparent 0%,
    transparent 100px,
    rgba(0, 0, 0, 0.95) 150px
  );
  z-index: 9999;
  pointer-events: none;
  transition: opacity 0.3s ease-out;
}
```

##### JavaScript実装例
```typescript
// CalculatorContext内
const [darknessEffect, setDarknessEffect] = useState<DarknessEffectState>({
  isActive: false,
  calculationCount: 0
});

const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

// 計算実行時
const calculate = useCallback(() => {
  // ... 計算ロジック ...
  
  const newCount = darknessEffect.calculationCount + 1;
  const shouldActivate = theme.name === 'halloween' && 
                         theme.features?.darknessEffect && 
                         newCount % 8 === 0;
  
  setDarknessEffect({
    isActive: shouldActivate,
    calculationCount: newCount
  });
}, [darknessEffect, theme]);

// マウス位置追跡
useEffect(() => {
  if (!darknessEffect.isActive) return;
  
  const handleMouseMove = (e: MouseEvent) => {
    setMousePosition({ x: e.clientX, y: e.clientY });
  };
  
  window.addEventListener('mousemove', handleMouseMove);
  return () => window.removeEventListener('mousemove', handleMouseMove);
}, [darknessEffect.isActive]);

// エフェクト解除
const clearDarknessEffect = useCallback(() => {
  setDarknessEffect(prev => ({ ...prev, isActive: false }));
}, []);

// 数字・演算子入力時に自動解除
const inputDigit = useCallback((digit: string) => {
  if (darknessEffect.isActive) {
    clearDarknessEffect();
  }
  // ... 通常の入力処理 ...
}, [darknessEffect.isActive, clearDarknessEffect]);
```

##### コンポーネント構造
```typescript
// Calculator.tsx
{darknessEffect.isActive && (
  <div 
    className="darkness-overlay"
    style={{
      '--mouse-x': `${mousePosition.x}px`,
      '--mouse-y': `${mousePosition.y}px`
    } as React.CSSProperties}
  />
)}
```

#### UX考慮事項
- エフェクト発動時もキーボード操作は可能（視覚効果のみ）
- アクセシビリティ: スクリーンリーダーには影響なし
- モバイル対応: タッチ位置でライトアップ（touchmoveイベント）
- パフォーマンス: CSS transformとrequestAnimationFrameで最適化

#### テスト項目
- 8回に1回の発動確率の検証
- Halloweenテーマ以外では発動しないことの確認
- マウス追従の滑らかさ
- キー入力による解除の動作確認
- モバイルデバイスでのタッチ対応
