import { useState, useCallback, useMemo } from 'react';
import { ThemeProvider, useTheme } from './contexts/ThemeContext';
import { CalculatorProvider } from './contexts/CalculatorContext';
import { HistoryProvider, useHistory } from './contexts/HistoryContext';
import { Calculator } from './components/Calculator';
import Clock from './components/Clock';
import { UnitConverter } from './components/UnitConverter';
import { HistoryPanel } from './components/HistoryPanel';
import { Settings } from './components/Settings';
import { useKeyboardShortcuts } from './hooks/useKeyboardShortcuts';
import './App.css';

type AppMode = 'calculator' | 'clock' | 'unitConverter';

function AppContent() {
  const [mode, setMode] = useState<AppMode>('calculator');
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const [isHistoryOpen, setIsHistoryOpen] = useState(false);
  
  const { theme } = useTheme();
  const { clearHistory } = useHistory();

  const handleModeChange = useCallback((newMode: AppMode) => {
    setMode(newMode);
  }, []);

  // キーボードショートカットを有効化
  useKeyboardShortcuts({
    mode,
    onModeChange: handleModeChange,
  });

  const handleHistorySelect = useCallback(() => {
    // Switch to calculator mode when selecting a history entry
    setMode('calculator');
    setIsHistoryOpen(false);
  }, []);

  const handleClearHistory = useCallback(() => {
    clearHistory();
  }, [clearHistory]);

  const handleOpenSettings = useCallback(() => setIsSettingsOpen(true), []);
  const handleCloseSettings = useCallback(() => setIsSettingsOpen(false), []);
  const handleOpenHistory = useCallback(() => setIsHistoryOpen(true), []);
  const handleCloseHistory = useCallback(() => setIsHistoryOpen(false), []);

  // Memoize app style
  const appStyle = useMemo(() => ({
    backgroundColor: theme.colors.background,
    color: theme.colors.primary
  }), [theme.colors.background, theme.colors.primary]);

  return (
    <div 
      className="app" 
      style={appStyle}
    >
      {/* Skip to main content link for screen readers */}
      <a href="#main-content" className="skip-to-main">
        メインコンテンツへスキップ
      </a>

      {/* Header */}
      <header className="app-header" role="banner">
        <h1 className="app-title">電卓アプリ</h1>
        
        <nav className="app-controls" aria-label="アプリケーションナビゲーション">
          {/* Mode Switcher */}
          <div className="mode-switcher" role="group" aria-label="モード切り替え">
            <button
              className={`mode-button ${mode === 'calculator' ? 'active' : ''}`}
              onClick={() => handleModeChange('calculator')}
              aria-label="電卓モード"
              aria-pressed={mode === 'calculator'}
              title="電卓モード"
            >
              🔢
            </button>
            <button
              className={`mode-button ${mode === 'clock' ? 'active' : ''}`}
              onClick={() => handleModeChange('clock')}
              aria-label="時計モード"
              aria-pressed={mode === 'clock'}
              title="時計モード"
            >
              🕐
            </button>
            <button
              className={`mode-button ${mode === 'unitConverter' ? 'active' : ''}`}
              onClick={() => handleModeChange('unitConverter')}
              aria-label="単位変換モード"
              aria-pressed={mode === 'unitConverter'}
              title="単位変換モード"
            >
              📏
            </button>
          </div>

          {/* Action Buttons */}
          <div className="action-buttons" role="group" aria-label="アクション">
            <button
              className="action-button"
              onClick={handleOpenHistory}
              aria-label="履歴を開く"
              aria-expanded={isHistoryOpen}
              title="履歴"
            >
              📋
            </button>
            <button
              className="action-button"
              onClick={handleOpenSettings}
              aria-label="設定を開く"
              aria-expanded={isSettingsOpen}
              title="設定"
            >
              ⚙️
            </button>
          </div>
        </nav>
      </header>

      {/* Main Content */}
      <main 
        id="main-content" 
        className="app-main" 
        role="main"
        aria-label={
          mode === 'calculator' ? '電卓' :
          mode === 'clock' ? '時計' :
          '単位変換'
        }
      >
        {mode === 'calculator' && <Calculator />}
        {mode === 'clock' && <Clock />}
        {mode === 'unitConverter' && <UnitConverter theme={theme} />}
      </main>

      {/* Settings Panel */}
      <Settings 
        isOpen={isSettingsOpen} 
        onClose={handleCloseSettings} 
      />

      {/* History Panel */}
      <HistoryPanel
        isOpen={isHistoryOpen}
        onClose={handleCloseHistory}
        onSelectEntry={handleHistorySelect}
        onClearHistory={handleClearHistory}
      />
    </div>
  );
}

function App() {
  return (
    <ThemeProvider>
      <CalculatorProvider>
        <HistoryProvider>
          <AppContent />
        </HistoryProvider>
      </CalculatorProvider>
    </ThemeProvider>
  );
}

export default App;
