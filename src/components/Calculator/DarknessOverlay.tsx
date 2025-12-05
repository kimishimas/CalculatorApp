import React from 'react';
import './DarknessOverlay.css';

interface DarknessOverlayProps {
  mousePosition: { x: number; y: number };
}

/**
 * DarknessOverlay Component
 * 
 * Creates a darkness effect overlay that covers the entire screen
 * with a spotlight following the mouse cursor position.
 * Used exclusively for the Halloween theme's special effect.
 */
export const DarknessOverlay: React.FC<DarknessOverlayProps> = React.memo(({ mousePosition }) => {
  return (
    <div 
      className="darkness-overlay"
      style={{
        '--mouse-x': `${mousePosition.x}px`,
        '--mouse-y': `${mousePosition.y}px`
      } as React.CSSProperties}
      aria-hidden="true"
    />
  );
});

DarknessOverlay.displayName = 'DarknessOverlay';
