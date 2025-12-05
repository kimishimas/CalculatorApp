# アーキテクチャ設計

## アプリケーション構造

```
src/
├── components/           # UIコンポーネント
│   ├── Calculator/      # 電卓モード
│   │   ├── Calculator.tsx
│   │   ├── Display.tsx
│   │   ├── Keypad.tsx
│   │   └── TaxButtons.tsx
│   ├── Clock/           # 時計モード
│   │   ├── Clock.tsx
│   │   └── DateCalculator.tsx
│   ├── UnitConverter/   # 単位変換
│   │   ├── UnitConverter.tsx
│   │   ├── CategorySelector.tsx
│   │   ├── UnitSelector.tsx
│   │   └── ConversionDisplay.tsx
│   ├── HistoryPanel/    # 履歴パネル
│   │   └── HistoryPanel.tsx
│   ├── Settings/        # 設定画面
│   │   ├── Settings.tsx
│   │   ├── TaxRateSettings.tsx
│   │   └── ThemeSettings.tsx
│   ├── common/          # 共通コンポーネント
│   │   ├── Button.tsx
│   │   └── Modal.tsx
│   └── ErrorBoundary.tsx
├── contexts/            # React Context
│   ├── CalculatorContext.tsx
│   ├── ThemeContext.tsx
│   └── HistoryContext.tsx
├── hooks/               # カスタムフック
│   ├── useKeyboardShortcuts.ts
│   └── useUnitConverter.ts
├── utils/               # ユーティリティ関数
│   ├── calculator.ts    # 計算ロジック
│   ├── taxCalculator.ts # 税計算
│   ├── unitConverter.ts # 単位変換
│   ├── dateCalculator.ts # 日付計算
│   ├── storage.ts       # LocalStorage操作
│   └── performance.ts   # パフォーマンス最適化
├── types/               # TypeScript型定義
│   └── index.ts
├── themes/              # テーマ定義
│   ├── digital.ts
│   ├── normal.ts
│   ├── halloween.ts
│   └── index.ts
├── App.tsx
└── main.tsx
```

## 状態管理設計

### Context構成

アプリケーション全体の状態を以下の3つのContextで管理：

1. **CalculatorContext**: 計算状態、現在のモード
2. **ThemeContext**: 選択されたテーマ
3. **HistoryContext**: 計算履歴

### Context + Reducer パターン

```typescript
// 1. アクションタイプ定義
type Action = { type: 'ACTION_NAME'; payload?: any };

// 2. Reducer作成
function reducer(state: State, action: Action): State { ... }

// 3. Context作成
const Context = createContext<ContextValue | undefined>(undefined);

// 4. Provider実装（メモ化されたアクション）
export function Provider({ children }) {
  const [state, dispatch] = useReducer(reducer, initialState);
  const actions = useCallback(...);
  const value = useMemo(() => ({ state, actions }), [state, actions]);
  return <Context.Provider value={value}>{children}</Context.Provider>;
}

// 5. カスタムフック
export function useFeature() {
  const context = useContext(Context);
  if (!context) throw new Error('Must be used within Provider');
  return context;
}
```

## コンポーネント設計パターン

### コンポーネント構造

各機能コンポーネントは以下の構造に従う：

```
ComponentName/
├── ComponentName.tsx      # メインコンポーネントロジック
├── ComponentName.css      # コンポーネントスタイル
├── index.ts               # クリーンなインポートのための再エクスポート
└── SubComponent.tsx       # 必要に応じてサブコンポーネント
```

### コンポーネント規約

- React.FCタイプを使用
- パフォーマンス最適化のためReact.memoでラップ
- 子コンポーネントに渡すイベントハンドラーはuseCallbackを使用
- 複雑な計算やスタイルはuseMemoを使用
- アクセシビリティのためARIA属性を含める
- インタラクティブ要素にroleとaria-label属性を追加

## データフロー

```
User Input
    ↓
Event Handler (useCallback)
    ↓
Context Action (dispatch)
    ↓
Reducer (state update)
    ↓
Context Value (useMemo)
    ↓
Component Re-render (React.memo)
    ↓
UI Update
```

## パフォーマンス最適化戦略

### メモ化

- **React.memo**: コンポーネントの不要な再レンダリング防止
- **useCallback**: 関数の再生成防止
- **useMemo**: 計算結果のキャッシュ

### コード分割

- Vite設定でReactベンダーチャンクを分離
- 動的インポートは現時点では不要（アプリサイズが小さい）

### 時計モードの最適化

- requestAnimationFrameまたはsetIntervalで1秒ごとに更新
- 不要な再レンダリングを防ぐためメモ化

### 履歴の制限

- 最新20件に制限
- 古いエントリーは自動削除

## エラーハンドリング戦略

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

### エラー処理

1. **ゼロ除算**: "Error: Cannot divide by zero" を表示、クリアを促す
2. **無効な入力**: 入力を無視、現在の状態を維持
3. **オーバーフロー**: "Error: Number too large" を表示
4. **変換エラー**: "Conversion failed" を表示、入力をリセット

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
};
```

## レスポンシブデザイン戦略

- **デスクトップ (>768px)**: 横長レイアウト、サイドパネルで履歴・設定表示
- **タブレット (768px-480px)**: 縦長レイアウト、モーダルで履歴・設定表示
- **モバイル (<480px)**: フルスクリーン、ボタンサイズ最適化、フルスクリーンモーダル

## アクセシビリティ戦略

- すべてのボタンに適切なaria-label
- キーボードナビゲーション対応
- フォーカス表示の明確化
- スクリーンリーダー対応
- 十分なコントラスト比（WCAG AA準拠）
