'use client';

import React from 'react';
import { Input } from '../../ui/Input';
import { Button } from '../../ui/Button';
import { Tooltip } from '../../ui/Tooltip';
import { SegmentedTabs } from '../../ui/SegmentedTabs';

interface SettingsProps {
  info: any;
  setInfo: (info: any) => void;
  tier: string;
  onTierChange: (newTier: string) => void;
  pageUrl: string;
  setPageUrl: (url: string) => void;
  isOwner: boolean;
  globalRole: string;
  onDelete: () => void;
}

export function TournamentSettingsTab({
  info,
  setInfo,
  tier,
  onTierChange,
  pageUrl,
  setPageUrl,
  isOwner,
  globalRole,
  onDelete,
}: SettingsProps) {
  const isAdmin = globalRole === 'admin';

  return (
    <div className="flex flex-col gap-5 w-full">

      <Input
        label="Wyświetlana nazwa"
        value={info.displayed_name || ''}
        onChange={(e) => setInfo({ ...info, displayed_name: e.target.value })}
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <Input
          label="Data (Tekst)"
          value={info.displayed_date || ''}
          onChange={(e) => setInfo({ ...info, displayed_date: e.target.value })}
          placeholder="np. Maj 2026"
        />
        <Input
          label="Data zakończenia"
          type="datetime-local"
          value={info.end_date ? info.end_date.slice(0, 16) : ''}
          onChange={(e) => setInfo({ ...info, end_date: e.target.value })}
        />
      </div>

      {isAdmin ? (
        <Input
          label="Link do strony turnieju"
          value={pageUrl}
          onChange={(e) => setPageUrl(e.target.value)}
          placeholder="np. 2026 (pozostaw puste, aby usunąć)"
          maxLength={100}
        />
      ) : (
        <div className="flex flex-col gap-1">
          <label className="text-[13px] font-normal text-text-700">Link do strony turnieju</label>
          <Tooltip content="Tylko administrator może zmienić link do turnieju" position="top" className="w-full">
            <Input
              value={pageUrl}
              disabled
              placeholder="Brak przypisanego linku"
              className="opacity-50 cursor-not-allowed"
            />
          </Tooltip>
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 items-start">
        <div className="flex flex-col gap-1.5">
          <label className="text-[13px] font-normal text-text-700">Status turnieju</label>
          <SegmentedTabs
            value={info.finished ? 'finished' : 'ongoing'}
            onChange={(val) => setInfo({ ...info, finished: val === 'finished' })}
            surface="card"
            fullWidth
            items={[
              { id: 'ongoing', label: 'W trakcie' },
              { id: 'finished', label: 'Zakończony' },
            ]}
          />
        </div>

        {isOwner && (
          <div className="flex flex-col gap-1.5">
            <label className="text-[13px] font-normal text-text-700">Tier turnieju</label>
            <div className="flex gap-1.5">
              {['S', 'A', 'B', 'C'].map((t) => {
                const isDisabled = t === 'S' && !isAdmin;
                const btn = (
                  <Button
                    key={t}
                    type="button"
                    size="sm"
                    variant={tier === t ? 'primary' : 'secondary'}
                    disabled={isDisabled}
                    onClick={() => onTierChange(t)}
                    className="w-9 h-9 p-0 font-semibold"
                  >
                    {t}
                  </Button>
                );

                return isDisabled ? (
                  <Tooltip key={t} content="Tylko administrator może ustawić S-Tier" position="top">
                    {btn}
                  </Tooltip>
                ) : btn;
              })}
            </div>
          </div>
        )}
      </div>

      {isOwner && (
        <div className="mt-2 p-4 border border-red-900/50 bg-red-950/20 rounded-md">
          <h4 className="text-sm text-red-400 font-semibold mb-1.5">Strefa Niebezpieczna</h4>
          <p className="text-xs text-text-700 mb-3">
            Usunięcie turnieju jest nieodwracalne. Usunie wszystkie wyniki i przypisania graczy.
          </p>
          <Button type="button" variant="danger" className="w-full" onClick={onDelete}>
            Usuń ten turniej
          </Button>
        </div>
      )}

    </div>
  );
}
