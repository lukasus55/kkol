'use client';

import React from 'react';
import { Modal } from '../../ui/Modal';
import { Button } from '../../ui/Button';
import { TournamentSettingsTab } from './TournamentSettingsTab';
import { TournamentPlayersTab } from './TournamentPlayersTab';
import { ConfirmationPopup } from '../../ui/ConfirmationPopup';
import { useUser } from '../UserProvider';
import { useTournamentEditor } from './useTournamentEditor';

interface TournamentEditorModalProps {
  isOpen: boolean;
  onClose: () => void;
  tournament: any;
  userRole: string;
  onSuccess: () => void;
}

export function TournamentEditorModal({ isOpen, onClose, tournament, userRole, onSuccess }: TournamentEditorModalProps) {
  const { user } = useUser();
  const globalRole = user?.role || '';
  const isAdmin = globalRole === 'admin';
  const isOwner = userRole === 'owner' || isAdmin;

  const {
    activeTab,
    setActiveTab,
    loading,
    saving,
    confirmConfig,
    setConfirmConfig,
    players,
    setPlayers,
    currentUserId,
    info,
    setInfo,
    tier,
    setTier,
    pageUrl,
    setPageUrl,
    handleSave,
    handleKick,
    handleRoleChange,
    handleAttendanceChange,
    handleAddPlayer,
    handleDelete,
  } = useTournamentEditor({
    isOpen,
    tournament,
    isAdmin,
    onSuccess,
    onClose,
  });

  const Footer = (
    <div className="flex justify-end gap-3 w-full">
      <Button variant="secondary" onClick={onClose}>Anuluj</Button>
      <Button variant="primary" onClick={handleSave} isLoading={saving}>Zapisz zmiany</Button>
    </div>
  );

  return (
    <>
      <ConfirmationPopup
        isOpen={confirmConfig.isOpen}
        title={confirmConfig.title}
        message={confirmConfig.message}
        onConfirm={confirmConfig.onConfirm}
        confirmText={confirmConfig.confirmText}
        onClose={() => setConfirmConfig({ ...confirmConfig, isOpen: false })}
      />

      <Modal
        isOpen={isOpen}
        onClose={onClose}
        height="h-[720px]"
        title={
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 w-full">
            <span className="truncate max-w-[220px] sm:max-w-[340px]">
              Edytuj: {tournament.displayed_name}
            </span>

            <div className="flex bg-bg-100 rounded-md p-1 gap-1 self-start sm:self-auto shrink-0">
              <Button
                type="button"
                variant="tertiary"
                className={`!px-3 !py-1 !text-xs font-medium !border-0 ${activeTab === 'players' ? '!bg-bg-300 !text-text-900' : '!bg-transparent !text-text-500 hover:!text-text-900'}`}
                onClick={() => setActiveTab('players')}
              >
                Uczestnicy
              </Button>
              <Button
                type="button"
                variant="tertiary"
                className={`!px-3 !py-1 !text-xs font-medium !border-0 ${activeTab === 'settings' ? '!bg-bg-300 !text-text-900' : '!bg-transparent !text-text-500 hover:!text-text-900'}`}
                onClick={() => setActiveTab('settings')}
              >
                Ustawienia
              </Button>
            </div>
          </div>
        }
        footer={Footer}
      >
        {loading ? (
          <div className="flex justify-center py-12 text-sm text-text-700">Wczytywanie...</div>
        ) : activeTab === 'players' ? (
          <TournamentPlayersTab
            players={players}
            setPlayers={setPlayers}
            isOwner={isOwner}
            currentUserId={currentUserId}
            onKick={handleKick}
            onRoleChange={handleRoleChange}
            onAttendanceChange={handleAttendanceChange}
            onAddPlayer={handleAddPlayer}
          />
        ) : (
          <TournamentSettingsTab
            info={info}
            setInfo={setInfo}
            tier={tier}
            onTierChange={setTier}
            pageUrl={pageUrl}
            setPageUrl={setPageUrl}
            isOwner={isOwner}
            globalRole={globalRole}
            onDelete={handleDelete}
          />
        )}
      </Modal>
    </>
  );
}
