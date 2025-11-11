import React, { useState, useEffect } from 'react';
import { useTheme } from '../../contexts/ThemeContext';
import './Clock.css';

/**
 * Clock Component
 * Displays current time and date with theme-based styling
 * Updates every second using requestAnimationFrame
 * 
 * Requirements: 4.2, 4.3, 4.4, 4.6
 */
const Clock: React.FC = () => {
  const { theme } = useTheme();
  const [currentTime, setCurrentTime] = useState(new Date());

  useEffect(() => {
    let animationFrameId: number;
    let lastUpdate = Date.now();

    const updateClock = () => {
      const now = Date.now();
      
      // Update only once per second to avoid unnecessary renders
      if (now - lastUpdate >= 1000) {
        setCurrentTime(new Date());
        lastUpdate = now;
      }

      animationFrameId = requestAnimationFrame(updateClock);
    };

    // Start the animation loop
    animationFrameId = requestAnimationFrame(updateClock);

    // Cleanup on unmount
    return () => {
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  // Format time as HH:MM:SS
  const formatTime = (date: Date): string => {
    const hours = date.getHours().toString().padStart(2, '0');
    const minutes = date.getMinutes().toString().padStart(2, '0');
    const seconds = date.getSeconds().toString().padStart(2, '0');
    return `${hours}:${minutes}:${seconds}`;
  };

  // Format date as YYYY年MM月DD日 (曜日)
  const formatDate = (date: Date): string => {
    const year = date.getFullYear();
    const month = (date.getMonth() + 1).toString().padStart(2, '0');
    const day = date.getDate().toString().padStart(2, '0');
    const weekdays = ['日', '月', '火', '水', '木', '金', '土'];
    const weekday = weekdays[date.getDay()];
    
    return `${year}年${month}月${day}日 (${weekday})`;
  };

  return (
    <div 
      className="clock-container"
      role="timer"
      aria-live="polite"
      aria-atomic="true"
      aria-label="現在時刻"
      style={{
        backgroundColor: theme.colors.background,
        color: theme.colors.display,
      }}
    >
      <div 
        className="clock-time"
        aria-label={`時刻: ${formatTime(currentTime)}`}
        style={{
          fontFamily: theme.fonts.display,
          color: theme.colors.primary,
        }}
      >
        {formatTime(currentTime)}
      </div>
      <div 
        className="clock-date"
        aria-label={`日付: ${formatDate(currentTime)}`}
        style={{
          fontFamily: theme.fonts.button,
          color: theme.colors.secondary,
        }}
      >
        {formatDate(currentTime)}
      </div>
    </div>
  );
};

export default Clock;
