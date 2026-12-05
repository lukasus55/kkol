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
  preferredVertical = 'bottom',
  preferredHorizontal = 'right',
}: ActionMenuProps) {
  const [open, setOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [menuStyle, setMenuStyle] = useState<React.CSSProperties>({
    position: 'fixed',
    top: 0,
    left: 0,
    visibility: 'hidden',
  });

  const triggerRef = useRef<HTMLDivElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);

  const visibleItems = items.filter((item) => !item.hidden);

  useEffect(() => {
    setMounted(true);
  }, []);

  const updatePosition = useCallback(() => {
    if (!triggerRef.current || !menuRef.current) return;

    const triggerRect = triggerRef.current.getBoundingClientRect();
    const menuRect = menuRef.current.getBoundingClientRect();

    const vw = window.innerWidth;
    const vh = window.innerHeight;
    const pad = 8;
    const offset = 6;

    const menuWidth = menuRect.width || 200;
    const menuHeight = menuRect.height || 100;

    // Horizontal positioning with automatic edge flip & clamp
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

    // Vertical positioning with automatic flip if preferred side overflows
    const spaceAbove = triggerRect.top - pad;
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

    setMenuStyle({
      position: 'fixed',
      top: `${Math.round(top)}px`,
      left: `${Math.round(left)}px`,
      visibility: 'visible',
      zIndex: 200,
    });
  }, [preferredHorizontal, preferredVertical]);

  useLayoutEffect(() => {
    if (!open) return;
    updatePosition();
  }, [open, updatePosition, visibleItems.length]);

  useEffect(() => {
    if (!open) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.stopPropagation();
        setOpen(false);
      }
    };

    const handleReposition = () => updatePosition();

    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('resize', handleReposition);
    window.addEventListener('scroll', handleReposition, true);

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('resize', handleReposition);
      window.removeEventListener('scroll', handleReposition, true);
    };
  }, [open, updatePosition]);

  if (visibleItems.length === 0) return null;

  const toggleMenu = (e: React.MouseEvent) => {
    e.stopPropagation();
    setOpen((prev) => !prev);
  };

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
              style={menuStyle}
              role="menu"
              onClick={(e) => e.stopPropagation()}
              className="min-w-[12.5rem] w-max max-w-[calc(100vw-16px)] bg-bg-100 border border-bg-300 rounded-md p-1 flex flex-col gap-0.5 animate-in fade-in duration-150"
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
