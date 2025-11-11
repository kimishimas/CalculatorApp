import { useEffect } from 'react';
import { useCalculator } from '../contexts/CalculatorContext';
import { Operation } from '../types';

type AppMode = 'calculator' | 'clock' | 'unitConverter';

interface UseKeyboardShortcutsProps {
  mode: AppMode;
  onModeChange: (mode: AppMode) => void;
}

export function useKeyboardShortcuts({ mode, onModeChange }: UseKeyboardShortcutsProps) {
  const calculator = useCalculator();

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      const key = event.key;
      
      // Tab キーでのモード切り替え
      if (key === 'Tab') {
        event.preventDefault();
        
        const modes: AppMode[] = ['calculator', 'clock', 'unitConverter'];
        const currentIndex = modes.indexOf(mode);
        const nextIndex = (currentIndex + 1) % modes.length;
        onModeChange(modes[nextIndex]);
        return;
      }

      // 電卓モード以外では、電卓のキーボード操作を無効化
      if (mode !== 'calculator') {
        return;
      }

      // 数字キー (0-9)
      if (/^[0-9]$/.test(key)) {
        event.preventDefault();
        calculator.inputDigit(key);
        return;
      }

      // 小数点
      if (key === '.' || key === ',') {
        event.preventDefault();
        calculator.inputDecimal();
        return;
      }

      // 演算子キー
      const operatorMap: Record<string, Operation> = {
        '+': 'add',
        '-': 'subtract',
        '*': 'multiply',
        '/': 'divide',
        '×': 'multiply',
        '÷': 'divide',
      };

      if (key in operatorMap) {
        event.preventDefault();
        calculator.performOperation(operatorMap[key]);
        return;
      }

      // Enter または = で計算実行
      if (key === 'Enter' || key === '=') {
        event.preventDefault();
        calculator.calculate();
        return;
      }

      // Escape または C でクリア
      if (key === 'Escape' || key.toLowerCase() === 'c') {
        event.preventDefault();
        calculator.clear();
        return;
      }

      // Backspace で1文字削除
      if (key === 'Backspace') {
        event.preventDefault();
        calculator.backspace();
        return;
      }

      // 矢印キーでカーソル移動
      if (key === 'ArrowLeft') {
        event.preventDefault();
        calculator.moveCursor('left');
        return;
      }

      if (key === 'ArrowRight') {
        event.preventDefault();
        calculator.moveCursor('right');
        return;
      }
    };

    // グローバルキーボードイベントリスナーを追加
    window.addEventListener('keydown', handleKeyDown);

    // クリーンアップ
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [mode, onModeChange, calculator]);
}
