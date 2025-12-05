# 実装タスクリスト

- [x] 1. プロジェクトのセットアップと基本構造の構築

  - Vite + React + TypeScript でプロジェクトを初期化
  - 必要な依存関係をインストール
  - ディレクトリ構造を作成（components、contexts、hooks、utils、types、themes）
  - 基本的な App.tsx と index.html を作成
  - _要件: 8.1_

- [x] 2. 型定義とデータモデルの実装

  - types/index.ts に全ての型定義を作成（Theme、TaxRate、HistoryEntry、CalculatorState、UnitDefinition 等）
  - 単位変換の定義（lengthUnits、weightUnits）を実装
  - エラータイプの定義を実装
  - _要件: 5.2, 5.3_

- [x] 3. LocalStorage ユーティリティの実装

  - utils/storage.ts を作成
  - LocalStorage への読み書き関数を実装（getItem、setItem、removeItem）
  - ストレージキーの定数を定義
  - エラーハンドリングを実装
  - _要件: 3.5, 6.7_

- [x] 4. テーマシステムの実装

  - [x] 4.1 テーマ定義ファイルの作成

    - themes/digital.ts、normal.ts、halloween.ts を作成
    - 各テーマの色、フォント、エフェクトを定義
    - _要件: 3.2, 3.3, 3.4_

  - [x] 4.2 ThemeContext の実装

    - contexts/ThemeContext.tsx を作成
    - テーマの状態管理と LocalStorage への永続化を実装
    - useTheme カスタムフックを実装
    - _要件: 3.5, 3.6_

- [x] 5. 計算ロジックの実装

  - [x] 5.1 基本計算ユーティリティの作成

    - utils/calculator.ts を作成
    - 四則演算関数を実装
    - エラーハンドリング（ゼロ除算、オーバーフロー）を実装
    - _要件: 1.2, 1.3, 1.6_

  - [x] 5.2 税計算ユーティリティの作成

    - utils/taxCalculator.ts を作成
    - 税込み計算関数を実装
    - 税抜き計算関数を実装
    - _要件: 2.2, 2.3_

  - [x] 5.3 単位変換ユーティリティの作成

    - utils/unitConverter.ts を作成
    - 単位変換関数を実装（toBase、fromBase 使用）
    - 変換式生成関数を実装
    - _要件: 5.4, 5.5, 5.6_

- [x] 6. CalculatorContext と状態管理の実装

  - contexts/CalculatorContext.tsx を作成
  - useReducer で計算状態を管理
  - 数字入力、演算子、計算実行、クリア、バックスペースのアクションを実装
  - カーソル位置管理と挿入機能を実装
  - 税計算の適用/解除機能を実装
  - _要件: 1.1, 1.2, 1.3, 1.4, 1.5, 2.2, 2.3, 7.1, 7.3, 7.4_

- [x] 7. HistoryContext の実装

  - contexts/HistoryContext.tsx を作成
  - 履歴の追加、取得、削除機能を実装
  - LocalStorage への永続化を実装
  - 最大 20 件の制限を実装
  - _要件: 6.1, 6.3, 6.5, 6.6, 6.7_

-

- [x] 8. 共通 UI コンポーネントの実装

  - [x] 8.1 Button コンポーネントの作成

    - components/common/Button.tsx を作成
    - ボタンのバリエーション（数字、演算子、機能）を実装
    - ホバー/アクティブ状態のスタイリングを実装
    - _要件: 8.2_

  - [x] 8.2 Modal コンポーネントの作成

    - components/common/Modal.tsx を作成
    - オーバーレイとモーダルコンテナを実装
    - 閉じるボタンと ESC キーでの閉じる機能を実装
    - _要件: 8.6_

- [x] 9. 電卓コンポーネントの実装

  - [x] 9.1 Display コンポーネントの作成

    - components/Calculator/Display.tsx を作成
    - 数値表示とフォーマット機能を実装
    - カーソル表示機能を実装
    - 税込み/税抜き状態の表示を実装
    - テーマに応じたスタイリングを適用
    - _要件: 1.1, 2.6, 7.3, 8.3_

  - [x] 9.2 Keypad コンポーネントの作成

    - components/Calculator/Keypad.tsx を作成
    - 数字ボタン（0-9）を実装
    - 演算子ボタン（+、-、×、÷）を実装
    - 小数点、イコール、クリアボタンを実装
    - バックスペースボタンを実装
    - _要件: 1.1, 1.2, 1.3, 1.4, 1.5, 7.1_

  - [x] 9.3 TaxButtons コンポーネントの作成

    - components/Calculator/TaxButtons.tsx を作成
    - 税率ボタンを動的に生成
    - 税率％をボタンに表示
    - 税込み/税抜きトグル機能を実装
    - _要件: 2.1, 2.2, 2.3, 2.4_

  - [x] 9.4 Calculator コンポーネントの統合

    - components/Calculator/Calculator.tsx を作成
    - Display、Keypad、TaxButtons を統合
    - キーボードイベントリスナーを実装
    - _要件: 1.1-1.6, 2.1-2.6, 7.1-7.6, 8.4_

- [x] 10. 時計コンポーネントの実装

  - components/Clock/Clock.tsx を作成
  - 現在時刻の取得と表示を実装
  - 1 秒ごとの更新（setInterval または requestAnimationFrame）を実装
  - 日付表示を実装
  - テーマに応じたスタイリングを適用
  - _要件: 4.2, 4.3, 4.4, 4.6_

- [x] 11. 単位変換コンポーネントの実装

- [ ] 11. 単位変換コンポーネントの実装

  - [x] 11.1 CategorySelector の作成

    - components/UnitConverter/CategorySelector.tsx を作成
    - 長さ/重さのカテゴリ選択 UI を実装
    - _要件: 5.1_

  - [x] 11.2 UnitSelector の作成

    - components/UnitConverter/UnitSelector.tsx を作成
    - ドロップダウンで単位選択を実装
    - カテゴリに応じた単位リストを表示
    - _要件: 5.2, 5.3_

  - [x] 11.3 ConversionDisplay の作成

    - components/UnitConverter/ConversionDisplay.tsx を作成
    - 入力値と変換結果を表示
    - 変換式を表示
    - _要件: 5.4, 5.6_

  - [x] 11.4 UnitConverter コンポーネントの統合

    - components/UnitConverter/UnitConverter.tsx を作成
    - 各子コンポーネントを統合
    - useUnitConverter フックを実装
    - 自動再計算機能を実装
    - _要件: 5.1-5.6_

- [x] 12. 履歴パネルコンポーネントの実装

  - components/HistoryPanel/HistoryPanel.tsx を作成
  - 履歴エントリーのリスト表示を実装
  - 各エントリーに計算式、結果、タイムスタンプを表示
  - エントリークリックで電卓に読み込む機能を実装
  - 個別削除ボタンを実装
  - 全削除ボタンを実装
  - _要件: 6.2, 6.3, 6.4, 6.5_

- [x] 13. 設定画面コンポーネントの実装

  - [x] 13.1 TaxRateSettings の作成

    - components/Settings/TaxRateSettings.tsx を作成
    - 現在の税率リスト表示を実装
    - 税率追加フォーム（ラベルと税率％入力）を実装
    - 税率編集機能を実装
    - 税率削除機能（最低 1 つは残す）を実装
    - LocalStorage への保存を実装
    - _要件: 2.1, 2.5_

  - [x] 13.2 ThemeSettings の作成

    - components/Settings/ThemeSettings.tsx を作成
    - テーマ選択 UI を実装（プレビュー付き）
    - テーマ変更機能を実装
    - _要件: 3.1, 3.5_

  - [x] 13.3 Settings コンポーネントの統合

    - components/Settings/Settings.tsx を作成
    - タブ UI で TaxRateSettings と ThemeSettings を切り替え
    - モーダル/パネルとして表示
    - _要件: 8.6_

- [x] 14. App コンポーネントの実装とモード切り替え

  - App.tsx を実装
  - 各 Context プロバイダーでラップ
  - ヘッダーにモード切り替えボタン、設定ボタン、履歴ボタンを配置
  - モード状態管理（電卓/時計/単位変換）を実装
  - 現在のモードに応じたコンポーネントを表示
  - 設定パネルと履歴パネルの開閉を管理
  - _要件: 4.1, 4.5, 8.6_

- [x] 15. キーボードショートカットの実装

  - グローバルキーボードイベントリスナーを実装
  - 数字キー、演算子キー、Enter、Escape、Backspace、矢印キーのハンドリングを実装
  - Tab キーでのモード切り替えを実装
  - _要件: 7.2, 7.5, 7.6, 8.4_

- [x] 16. レスポンシブデザインの実装

  - CSS メディアクエリを実装
  - デスクトップレイアウト（サイドパネル）を実装
  - タブレット/モバイルレイアウト（モーダル）を実装
  - ボタンサイズの最適化を実装
  - _要件: 8.5_

- [x] 17. アクセシビリティの実装

  - すべてのボタンに aria-label を追加
  - キーボードナビゲーションのフォーカス管理を実装
  - スクリーンリーダー対応の ARIA 属性を追加
  - 十分なコントラスト比を確保
  - _要件: 8.1, 8.2_

- [x] 18. ハロウィンテーマ専用: 暗闇エフェクトの実装





  - [x] 18.1 CalculatorContext に暗闇エフェクト状態を追加



    - DarknessEffectState 型を追加（isActive、calculationCount）
    - 計算回数カウンターを実装
    - 8回に1回の発動ロジックを実装（calculationCount % 8 === 0）
    - Halloweenテーマ選択時のみ発動する条件分岐を実装
    - clearDarknessEffect アクションを実装
    - _要件: 3.7.1, 3.7.6_

  - [x] 18.2 マウス位置追跡の実装



    - マウス位置の状態管理（mousePosition: { x, y }）を追加
    - mousemove イベントリスナーを実装
    - touchmove イベントリスナーを実装（モバイル対応）
    - エフェクト発動時のみイベントリスナーを登録
    - _要件: 3.7.3, 3.7.4_

  - [x] 18.3 暗闇オーバーレイコンポーネントの作成



    - DarknessOverlay.tsx を作成
    - radial-gradient を使用した暗転レイヤーを実装
    - CSS カスタムプロパティ（--mouse-x、--mouse-y）でマウス位置を反映
    - ライト半径150pxの円形グラデーションを実装
    - z-index 9999 で最前面に配置
    - pointer-events: none で操作を妨げない設定
    - _要件: 3.7.2, 3.7.3_

  - [x] 18.4 Calculator コンポーネントへの統合



    - darknessEffect.isActive 時に DarknessOverlay を表示
    - マウス位置をプロップスとして渡す
    - 数字・演算子入力時に clearDarknessEffect を呼び出す
    - キーボード入力でもエフェクトが解除されることを確認
    - _要件: 3.7.5_

  - [x] 18.5 Halloween テーマ定義の更新



    - themes/halloween.ts に features.darknessEffect: true を追加
    - 他のテーマ（digital、normal）には darknessEffect: false を設定
    - _要件: 3.7.6_

  - [x] 18.6 暗闇エフェクトのスタイリング



    - DarknessOverlay.css を作成
    - フェードイン/フェードアウトのトランジションを実装
    - モバイルでの表示最適化
    - パフォーマンス最適化（will-change、transform）
    - _要件: 3.7.2, 3.7.3, 3.7.4_

- [x] 19. 最終統合とポリッシュ

  - すべてのコンポーネントを統合
  - エラーハンドリングの最終確認
  - パフォーマンス最適化（React.memo、useCallback、useMemo）
  - アニメーションとトランジションの追加
  - ビルドとデプロイの準備
  - _要件: 全体_
