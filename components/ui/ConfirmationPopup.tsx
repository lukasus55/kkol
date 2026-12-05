'use client';

import React, { useEffect, useRef } from 'react';
import { AlertTriangle } from 'lucide-react';
import { Button } from './Button';

interface ConfirmationPopupProps {
  isOpen: boolean;
  title?: string;
  message: string;
  confirmText?: string;
  cancelText?: string;
  confirmVariant?: 'primary' | 'danger';
  onConfirm: () => void;
  onClose: () => void;
}

export function ConfirmationPopup({
  isOpen,
  title = "Potwierdzenie",
  message,
  confirmText = "Zatwierdź",
  cancelText = "Anuluj",
  confirmVariant = "primary",
  onConfirm,
  onClose
}: ConfirmationPopupProps) {
  const popupRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => popupRef.current?.focus(), 10);
    }
  }, [isOpen]);

  const mouseDownTargetRef = useRef<EventTarget | null>(null);

  if (!isOpen) return null;

  return (
    <div
      ref={popupRef}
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
      className="fixed inset-0 z-[200] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in duration-200 outline-none"
    >
      <div className="bg-bg-100 border border-bg-300 rounded-md max-w-sm w-full overflow-hidden animate-in zoom-in-95 duration-200">
        <div className="flex items-start gap-3.5 p-5">
          <div className="flex-shrink-0 p-2.5 bg-yellow-500/10 rounded-full">
            <AlertTriangle className="w-6 h-6 text-yellow-500" />
          </div>
          <div className="flex-1 mt-0.5">
            <h3 className="text-base font-semibold text-text-900 mb-1.5">{title}</h3>
            <p className="text-text-700 text-sm leading-relaxed" dangerouslySetInnerHTML={{ __html: message }}></p>
          </div>
        </div>
        <div className="bg-bg-200 px-5 py-3.5 flex justify-end gap-2.5">
          <Button variant="outline" onClick={onClose}>{cancelText}</Button>
          <Button variant={confirmVariant} onClick={() => { onConfirm(); onClose(); }}>
            {confirmText}
          </Button>
        </div>
      </div>
    </div>
  );
}
