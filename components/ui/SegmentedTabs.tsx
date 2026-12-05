'use client';

import React from 'react';
import { Button } from './Button';

export interface SegmentedTabItem<T extends string> {
  id: T;
  label: React.ReactNode;
  icon?: React.ReactNode;
  count?: number;
}

interface SegmentedTabsProps<T extends string> {
  items: SegmentedTabItem<T>[];
  value: T;
  onChange: (value: T) => void;
  surface?: 'dark' | 'card';
  fullWidth?: boolean;
  className?: string;
}

export function SegmentedTabs<T extends string>({
  items,
  value,
  onChange,
  surface = 'dark',
  fullWidth = false,
  className = '',
}: SegmentedTabsProps<T>) {
  const containerBg = surface === 'dark' ? 'bg-bg-100' : 'bg-bg-200';

  return (
    <div
      className={`inline-flex items-center gap-1 p-1 rounded-md border border-bg-300 ${containerBg} ${
        fullWidth ? 'w-full' : ''
      } ${className}`}
    >
      {items.map((item) => {
        const isActive = item.id === value;
        return (
          <Button
            key={item.id}
            type="button"
            variant={isActive ? 'secondary' : 'ghost'}
            size="sm"
            onClick={() => onChange(item.id)}
            className={`${fullWidth ? 'flex-1' : ''} h-7 px-3 text-xs whitespace-nowrap border ${
              isActive
                ? 'border-bg-400 text-text-900 hover:bg-bg-300'
                : 'border-transparent text-text-500 hover:text-text-900 hover:bg-bg-200'
            }`}
          >
            {item.icon}
            <span>{item.label}</span>
            {item.count !== undefined && (
              <span
                className={`px-1.5 py-0.5 rounded text-[11px] font-medium leading-none ${
                  isActive ? 'bg-bg-400 text-text-900' : 'bg-bg-300 text-text-500'
                }`}
              >
                {item.count}
              </span>
            )}
          </Button>
        );
      })}
    </div>
  );
}
