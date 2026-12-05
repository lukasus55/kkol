import React, { useEffect, useRef } from 'react';
import { X } from 'lucide-react';

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: React.ReactNode;
  children: React.ReactNode;
  maxWidth?: string;
  footer?: React.ReactNode;
  height?: string;
}

export function Modal({ isOpen, onClose, title, children, maxWidth = 'max-w-3xl', footer, height }: ModalProps) {
  const modalRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
      setTimeout(() => modalRef.current?.focus(), 10);
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  const mouseDownTargetRef = useRef<EventTarget | null>(null);

  if (!isOpen) return null;

  return (
    <div
      ref={modalRef}
      tabIndex={-1}
      onKeyDown={(e) => {
        if (e.key === 'Escape') {
          e.stopPropagation();
          onClose();
        }
      }}
      onMouseDown={(e) => {
        mouseDownTargetRef.current = e.target;
      }}
      onClick={(e) => {
        if (e.target === e.currentTarget && mouseDownTargetRef.current === e.currentTarget) {
          onClose();
        }
      }}
      className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6 bg-black/60 backdrop-blur-sm animate-in fade-in duration-200 outline-none"
    >
      <div
        className={`bg-bg-100 border border-bg-300 rounded-md w-full flex flex-col ${height || 'h-[650px]'} max-h-[92vh] sm:max-h-[88vh] overflow-hidden animate-in zoom-in-95 duration-200 ${maxWidth}`}
      >
        <div className="px-5 py-3.5 flex justify-between items-center gap-3 bg-bg-200 flex-shrink-0">
          <div className="text-base font-semibold text-text-900 tracking-tight flex-1 min-w-0">{title}</div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Zamknij"
            className="text-text-500 hover:text-text-900 transition-colors p-1.5 rounded-md hover:bg-bg-300 shrink-0"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-5 overflow-y-auto bg-bg-100 flex-1 custom-scrollbar">
          {children}
        </div>

        {footer && (
          <div className="px-5 py-3.5 bg-bg-200 flex-shrink-0">
            {footer}
          </div>
        )}
      </div>
    </div>
  );
}
