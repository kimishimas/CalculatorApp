import React, { useEffect, useRef, useMemo } from 'react';
import { useTheme } from '../../contexts/ThemeContext';
import './Modal.css';

export interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  children: React.ReactNode;
  title?: string;
  className?: string;
}

/**
 * Modal component with overlay and ESC key support
 * Provides a centered modal dialog with backdrop
 */
export const Modal: React.FC<ModalProps> = React.memo(({
  isOpen,
  onClose,
  children,
  title,
  className = ''
}) => {
  const { theme } = useTheme();
  const modalRef = useRef<HTMLDivElement>(null);

  // Handle ESC key press
  useEffect(() => {
    const handleEscKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape' && isOpen) {
        onClose();
      }
    };

    if (isOpen) {
      document.addEventListener('keydown', handleEscKey);
      // Prevent body scroll when modal is open
      document.body.style.overflow = 'hidden';
    }

    return () => {
      document.removeEventListener('keydown', handleEscKey);
      document.body.style.overflow = 'unset';
    };
  }, [isOpen, onClose]);

  // Handle click outside modal
  const handleOverlayClick = (event: React.MouseEvent<HTMLDivElement>) => {
    if (event.target === event.currentTarget) {
      onClose();
    }
  };

  // Focus trap - focus first focusable element when modal opens
  useEffect(() => {
    if (isOpen && modalRef.current) {
      const focusableElements = modalRef.current.querySelectorAll(
        'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
      );
      const firstElement = focusableElements[0] as HTMLElement;
      if (firstElement) {
        firstElement.focus();
      }
    }
  }, [isOpen]);

  // Memoize style objects
  const containerStyle = useMemo(() => ({
    '--modal-bg-color': theme.colors.background,
    '--modal-text-color': theme.colors.buttonText,
    '--modal-border-color': theme.colors.secondary,
  } as React.CSSProperties), [theme.colors.background, theme.colors.buttonText, theme.colors.secondary]);

  const closeButtonStyle = useMemo(() => ({
    '--close-button-color': theme.colors.buttonText,
    '--close-button-hover': theme.colors.primary,
  } as React.CSSProperties), [theme.colors.buttonText, theme.colors.primary]);

  if (!isOpen) {
    return null;
  }

  return (
    <div 
      className="modal-overlay"
      onClick={handleOverlayClick}
      role="dialog"
      aria-modal="true"
      aria-labelledby={title ? 'modal-title' : undefined}
    >
      <div 
        ref={modalRef}
        className={`modal-container ${className}`}
        style={containerStyle}
      >
        {/* Header with title and close button */}
        <div className="modal-header">
          {title && (
            <h2 id="modal-title" className="modal-title">
              {title}
            </h2>
          )}
          <button
            className="modal-close-button"
            onClick={onClose}
            aria-label="Close"
            style={closeButtonStyle}
          >
            ✕
          </button>
        </div>

        {/* Modal content */}
        <div className="modal-content">
          {children}
        </div>
      </div>
    </div>
  );
});
