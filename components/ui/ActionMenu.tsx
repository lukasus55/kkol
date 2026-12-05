'use client';

import React, { useState, useRef, useEffect, useLayoutEffect, useCallback } from 'react';
import { createPortal } from 'react-dom';
import { MoreHorizontal } from 'lucide-react';
import { Button } from './Button';

export interface ActionMenuItem {
  id: string;
  label: string;
  icon?: React.ReactNode;
  onClick: () => void;
  variant?: 'default' | 'danger';
  hidden?: boolean;
  dividerBefore?: boolean;
}

interface ActionMenuProps {
  items: ActionMenuItem[];
  trigger?: React.ReactNode;
  ariaLabel?: string;
  preferredVertical?: 'top' | 'bottom';
  preferredHorizontal?: 'left' | 'right';
}

export function ActionMenu({
  items,
  trigger,
  ariaLabel = 'Więcej opcji',
  preferredVertical = 'top',
  preferredHorizontal = 'left',
}: ActionMenuProps) {
  const [open, setOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const initialCoordsRef = useRef<{ top: number; left: number } | null>(null);
  const triggerRef = useRef<HTMLDivElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);

  const visibleItems = items.filter((item) => !item.hidden);

  useEffect(() => {
    setMounted(true);
  }, []);

  const computeCoords = useCallback(
    (menuWidth: number, menuHeight: number) => {
      if (!triggerRef.current) return null;

      const triggerRect = triggerRef.current.getBoundingClientRect();
      const vw = window.innerWidth;
      const vh = window.innerHeight;
      const pad = 8;
      const topSafe = triggerRect.top >= 64 ? 72 : pad;
      const offset = 6;

      // Horizontal: default East (expand rightward from trigger.left), flip West if overflowing right edge
      let left: number;
      if (preferredHorizontal === 'left') {
        left = triggerRect.left;
        if (left + menuWidth > vw - pad) {
          left = triggerRect.right - menuWidth;
        }
      } else {
        left = triggerRect.right - menuWidth;
        if (left < pad) {
          left = triggerRect.left;
        }
      }
      left = Math.max(pad, Math.min(left, vw - pad - menuWidth));

      // Vertical: default North (above trigger), flip South if overflowing top safe area
      const spaceAbove = triggerRect.top - topSafe;
      const spaceBelow = vh - pad - triggerRect.bottom;

      let top: number;
      if (preferredVertical === 'top') {
        if (spaceAbove >= menuHeight + offset || spaceAbove >= spaceBelow) {
          top = triggerRect.top - menuHeight - offset;
        } else {
          top = triggerRect.bottom + offset;
        }
      } else {
        if (spaceBelow >= menuHeight + offset || spaceBelow >= spaceAbove) {
          top = triggerRect.bottom + offset;
        } else {
          top = triggerRect.top - menuHeight - offset;
        }
      }
      top = Math.max(pad, Math.min(top, vh - pad - menuHeight));

      return { top: Math.round(top), left: Math.round(left) };
    },
    [preferredHorizontal, preferredVertical]
  );

  const applyPosition = useCallback(() => {
    const el = menuRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const coords = computeCoords(rect.width || 200, rect.height || 100);
    if (!coords) return;

    el.style.top = `${coords.top}px`;
    el.style.left = `${coords.left}px`;
    el.style.visibility = 'visible';
    el.style.opacity = '1';
  }, [computeCoords]);

  useLayoutEffect(() => {
    if (!open) return;
    applyPosition();
  }, [open, applyPosition, visibleItems.length]);

  useEffect(() => {
    if (!open) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.stopPropagation();
        setOpen(false);
      }
    };

    const handleReposition = () => applyPosition();

    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('resize', handleReposition);
    window.addEventListener('scroll', handleReposition, true);

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('resize', handleReposition);
      window.removeEventListener('scroll', handleReposition, true);
    };
  }, [open, applyPosition]);

  if (visibleItems.length === 0) return null;

  const toggleMenu = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (!open) {
      const estHeight = visibleItems.length * 36 + 12;
      initialCoordsRef.current = computeCoords(200, estHeight);
    }
    setOpen((prev) => !prev);
  };

  const initialCoords = initialCoordsRef.current;

  return (
    <div ref={triggerRef} className="inline-flex items-center" onClick={(e) => e.stopPropagation()}>
      {trigger ? (
        <div onClick={toggleMenu} className="inline-flex items-center">
          {trigger}
        </div>
      ) : (
        <Button
          type="button"
          variant="ghost"
          size="icon"
          onClick={toggleMenu}
          aria-label={ariaLabel}
          aria-expanded={open}
        >
          <MoreHorizontal className="w-4 h-4" />
        </Button>
      )}

      {open &&
        mounted &&
        createPortal(
          <>
            <div
              className="fixed inset-0 z-[190]"
              onClick={(e) => {
                e.stopPropagation();
                setOpen(false);
              }}
            />
            <div
              ref={menuRef}
              style={{
                position: 'fixed',
                top: initialCoords ? `${initialCoords.top}px` : '-9999px',
                left: initialCoords ? `${initialCoords.left}px` : '-9999px',
                visibility: 'hidden',
                opacity: 0,
                zIndex: 200,
                transitionProperty: 'opacity',
                transitionDuration: '120ms',
              }}
              role="menu"
              onClick={(e) => e.stopPropagation()}
              className="min-w-[12.5rem] w-max max-w-[calc(100vw-16px)] bg-bg-100 border border-bg-300 rounded-md p-1 flex flex-col gap-0.5"
            >
              {visibleItems.map((item) => {
                const isDanger = item.variant === 'danger';
                return (
                  <React.Fragment key={item.id}>
                    {item.dividerBefore && <div className="border-t border-bg-300 my-1" />}
                    <Button
                      type="button"
                      role="menuitem"
                      variant={isDanger ? 'danger' : 'ghost'}
                      size="sm"
                      onClick={() => {
                        setOpen(false);
                        item.onClick();
                      }}
                      className={`w-full justify-start h-8 px-2.5 text-xs font-normal whitespace-nowrap ${
                        isDanger
                          ? 'bg-transparent text-red-400 hover:bg-red-500/10 hover:text-red-300'
                          : 'text-text-700 hover:text-text-900 hover:bg-bg-200'
                      }`}
                    >
                      {item.icon && <span className="shrink-0 flex items-center">{item.icon}</span>}
                      <span>{item.label}</span>
                    </Button>
                  </React.Fragment>
                );
              })}
            </div>
          </>,
          document.body
        )}
    </div>
  );
}
