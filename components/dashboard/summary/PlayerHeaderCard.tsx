'use client';

import React from 'react';
import { LiveAvailabilityInfo, getStatusDetails } from './availabilityHelper';

interface PlayerHeaderCardProps {
  user: any;
  statusInfo: LiveAvailabilityInfo;
}

export function PlayerHeaderCard({ user, statusInfo }: PlayerHeaderCardProps) {
  const pfpSrc = user?.pfp_base64
    ? `data:image/webp;base64,${user.pfp_base64}`
    : '/img/default_pfp.webp';

  const roleLabels: Record<string, string> = {
    admin: 'Administrator',
    organizer: 'Organizator',
    player: 'Gracz',
  };

  const myStatusDetails = getStatusDetails(statusInfo.status);

  return (
    <div className="w-full bg-bg-200 rounded-md p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
      {/* User profile info */}
      <div className="flex items-center gap-3.5 min-w-0">
        <img
          src={pfpSrc}
          alt={user?.displayed_name || 'Gracz'}
          className="w-12 h-12 sm:w-14 sm:h-14 rounded-full object-cover shrink-0 border border-bg-300"
        />
        <div className="flex flex-col min-w-0">
          <div className="flex items-center gap-2 flex-wrap">
            <span className="text-lg sm:text-xl font-bold text-white truncate max-w-full">
              {user?.displayed_name}
            </span>
            <span className="text-[11px] font-semibold px-2 py-0.5 rounded bg-bg-300 text-text-700 tracking-wide uppercase shrink-0">
              {roleLabels[user?.role] || user?.role || 'Gracz'}
            </span>
          </div>
          <span className="text-xs text-text-500 mt-0.5 truncate">
            @{user?.id}
          </span>
        </div>
      </div>

      {/* Raw Availability Status */}
      <div className="flex items-center gap-2 self-start sm:self-auto shrink-0">
        <span className={`w-2 h-2 rounded-full shrink-0 ${myStatusDetails.dotClass}`} />
        <span className={`text-sm ${myStatusDetails.textClass}`}>
          {myStatusDetails.label}
        </span>
        {statusInfo.until && (
          <span className="text-xs text-text-500">do {statusInfo.until}</span>
        )}
        {!statusInfo.until && statusInfo.nextStart && (
          <span className="text-xs text-text-500">od {statusInfo.nextStart}</span>
        )}
      </div>
    </div>
  );
}
