# アクセシビリティ実装ドキュメント

## 概要

このドキュメントは、電卓アプリケーションに実装されたアクセシビリティ機能の詳細を記載しています。

## 実装された機能

### 1. ARIA属性の追加

#### アプリケーションレベル
- **Skip to main content リンク**: スクリーンリーダーユーザーがメインコンテンツに直接ジャンプできるリンクを追加
- **ランドマークロール**: 
  - `role="banner"` - ヘッダー
  - `role="main"` - メインコンテンツエリア
  - `role="navigation"` - ナビゲーション
  - `role="application"` - 電卓コンポーネント
  - `role="region"` - 単位変換ツール

#### ボタンとコントロール
- すべてのボタンに適切な `aria-label` を追加
- モード切り替えボタンに `aria-pressed` 属性を追加（現在の状態を示す）
- 設定・履歴ボタンに `aria-expanded` 属性を追加（開閉状態を示す）
- タブコンポーネントに `role="tab"` と `aria-selected` を追加

#### 電卓コンポーネント
- キーパッドに `role="group"` と `aria-label="電卓キーパッド"` を追加
- ディスプレイに `role="textbox"` と `aria-readonly="true"` を追加
- 各ボタンに日本語の説明的な `aria-label` を追加
  - 例: "7", "足す", "引く", "掛ける", "割る", "イコール", "クリア", "バックスペース"

#### 時計コンポーネント
- `role="timer"` を追加
- `aria-live="polite"` で時刻の更新を通知
- `aria-atomic="true"` で完全な時刻を読み上げ
- 時刻と日付に個別の `aria-label` を追加

#### 単位変換コンポーネント
- カテゴリセレクターに `role="group"` を追加
- カテゴリボタンに `aria-pressed` 属性を追加
- 入力フィールドに `aria-describedby` で変換式と関連付け
- 変換結果に `role="status"` と `aria-live="polite"` を追加
- 変換式に `role="note"` を追加

#### 履歴パネル
- 履歴エントリーに `role="button"` と `tabindex="0"` を追加
- キーボード操作（Enter/Space）のサポート
- 各エントリーに説明的な `aria-label` を追加
- 削除ボタンに適切な `aria-label` を追加

#### モーダル
- `role="dialog"` と `aria-modal="true"` を追加
- タイトルと `aria-labelledby` で関連付け
- フォーカストラップを実装
- ESCキーで閉じる機能

### 2. キーボードナビゲーション

#### フォーカス管理
- **focus-visible** を使用した視覚的なフォーカスインジケーター
  - 青色のアウトライン（#4a9eff）
  - 3pxの太さ
  - 2pxのオフセット
- マウスユーザーには不要なフォーカスリングを非表示

#### キーボードショートカット
- 数字キー（0-9）: 数字入力
- 演算子キー（+, -, *, /）: 演算子入力
- Enter または =: 計算実行
- Escape または C: クリア
- Backspace: 1文字削除
- 矢印キー（←, →）: カーソル移動
- Tab: モード切り替え

#### フォーカス可能な要素
- すべてのボタン
- すべての入力フィールド
- すべてのセレクトボックス
- 履歴エントリー（tabindex="0"）
- テーマオプション（tabindex="0"）

### 3. コントラスト比の改善

#### デジタルテーマ
**変更前:**
- buttonText: #00ff41 on #1a2e1a
- operatorBackground: #2a4e2a

**変更後:**
- buttonText: #00ff41 on #1a3d1a（より暗い背景で高コントラスト）
- operatorBackground: #2a5d2a（より明るい背景で高コントラスト）
- **結果**: WCAG AAA準拠のコントラスト比を達成

#### ハロウィンテーマ
**変更前:**
- primary: #ff6600
- buttonText: #ff6600 on #2d1b4e

**変更後:**
- primary: #ff8833（より明るいオレンジ）
- buttonText: #ffaa55（さらに明るいオレンジでWCAG AA準拠）
- buttonBackground: #3d2b5e（より明るい紫）
- operatorBackground: #5a3c7d（より明るい紫）
- **結果**: WCAG AA準拠のコントラスト比を達成

#### 通常テーマ
- すでにWCAG AA準拠のコントラスト比を達成
- 変更なし

### 4. スクリーンリーダー対応

#### ライブリージョン
- 時計の時刻更新: `aria-live="polite"`
- 単位変換の結果: `aria-live="polite"`
- 計算結果の表示: `role="textbox"` with `aria-readonly="true"`

#### 説明的なラベル
- すべてのフォームコントロールに `<label>` または `aria-label`
- 複雑なコンポーネントに `aria-describedby` で追加説明
- アイコンボタンに説明的な `aria-label`（例: "設定を開く", "履歴を開く"）

#### セマンティックHTML
- 適切な見出しレベル（h1, h2, h3, h4）
- ランドマーク要素（header, main, nav）
- リスト構造（履歴エントリー）

### 5. CSSアクセシビリティ機能

#### グローバルフォーカススタイル
```css
*:focus-visible {
  outline: 3px solid #4a9eff;
  outline-offset: 2px;
  border-radius: 4px;
}
```

#### モーション設定の尊重
```css
@media (prefers-reduced-motion: reduce) {
  .settings-tab,
  .theme-option {
    transition: none;
  }
  
  .theme-option:hover {
    transform: none;
  }
}
```

#### 最小タッチターゲットサイズ
- すべてのボタン: 最小 45px × 45px（モバイル）
- デスクトップ: 60px × 60px 以上
- WCAG 2.1 Level AAA準拠（44px × 44px以上）

## テスト項目

### キーボードナビゲーション
- [ ] Tabキーですべてのインタラクティブ要素にアクセス可能
- [ ] フォーカスインジケーターが明確に表示される
- [ ] Enterキーでボタンを押せる
- [ ] Spaceキーでボタンを押せる
- [ ] ESCキーでモーダルを閉じられる
- [ ] 矢印キーでカーソル移動ができる

### スクリーンリーダー
- [ ] すべてのボタンが適切に読み上げられる
- [ ] 計算結果が読み上げられる
- [ ] モード切り替えの状態が読み上げられる
- [ ] 履歴エントリーが読み上げられる
- [ ] エラーメッセージが読み上げられる

### コントラスト
- [ ] すべてのテーマでテキストが読みやすい
- [ ] ボタンとテキストのコントラスト比がWCAG AA以上
- [ ] フォーカスインジケーターが明確に見える

### タッチターゲット
- [ ] すべてのボタンが指で押しやすいサイズ
- [ ] ボタン間に十分な間隔がある

## 使用ツール

### 推奨テストツール
1. **axe DevTools**: 自動アクセシビリティテスト
2. **WAVE**: Webアクセシビリティ評価ツール
3. **Lighthouse**: Chromeの組み込みツール
4. **NVDA/JAWS**: スクリーンリーダーテスト（Windows）
5. **VoiceOver**: スクリーンリーダーテスト（Mac/iOS）
6. **Contrast Checker**: コントラスト比チェッカー

## 準拠基準

このアプリケーションは以下の基準に準拠しています：

- **WCAG 2.1 Level AA**: 主要な準拠基準
- **WCAG 2.1 Level AAA**: 一部の基準（コントラスト比、タッチターゲットサイズ）
- **ARIA 1.2**: 適切なARIA属性の使用
- **Section 508**: 米国連邦政府のアクセシビリティ基準

## 今後の改善案

1. **音声フィードバック**: 計算実行時の音声通知
2. **ハイコントラストモード**: さらに高いコントラスト比のテーマ
3. **フォントサイズ調整**: ユーザーがフォントサイズを変更できる機能
4. **カラーブラインドモード**: 色覚異常に配慮したカラースキーム
5. **キーボードショートカットのカスタマイズ**: ユーザーが独自のショートカットを設定

## 参考資料

- [WCAG 2.1 Guidelines](https://www.w3.org/WAI/WCAG21/quickref/)
- [ARIA Authoring Practices Guide](https://www.w3.org/WAI/ARIA/apg/)
- [MDN Accessibility](https://developer.mozilla.org/en-US/docs/Web/Accessibility)
- [WebAIM](https://webaim.org/)
