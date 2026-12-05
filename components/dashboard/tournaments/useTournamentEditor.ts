'use client';

import { useState, useEffect, useCallback, useRef } from 'react';
import { useToast } from '../../ui/ToastProvider';

export const normalizeTournamentUrl = (val: string) => val.trim().replace(/^\/+/, '');

async function postJson<T = any>(url: string, payload: Record<string, any>): Promise<{ ok: boolean; data: T }> {
  const res = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });
  const data = await res.json().catch(() => ({}));
  return { ok: res.ok, data };
}

function mapResults(list: any[]) {
  return list.map((p) => ({
    player_id: p.id,
    position: p.position === '' || p.position === null ? null : parseInt(p.position, 10),
    total_points: p.total_points === '' || p.total_points === null ? null : parseFloat(p.total_points),
  }));
}

interface ConfirmConfig {
  isOpen: boolean;
  title: string;
  message: string;
  onConfirm: () => void;
  confirmText?: string;
}

interface UseTournamentEditorParams {
  isOpen: boolean;
  tournament: any;
  isAdmin: boolean;
  onSuccess: () => void;
  onClose: () => void;
}

export function useTournamentEditor({ isOpen, tournament, isAdmin, onSuccess, onClose }: UseTournamentEditorParams) {
  const [activeTab, setActiveTab] = useState<'players' | 'settings'>('players');
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const { addToast } = useToast();

  const [confirmConfig, setConfirmConfig] = useState<ConfirmConfig>({
    isOpen: false,
    title: '',
    message: '',
    onConfirm: () => {},
  });

  const [players, setPlayers] = useState<any[]>([]);
  const [currentUserId, setCurrentUserId] = useState<string | null>(null);
  const [info, setInfo] = useState({
    tournament_id: tournament.id,
    displayed_name: tournament.displayed_name,
    displayed_date: tournament.details?.displayed_date || '',
    end_date: tournament.details?.end_date || '',
    finished: tournament.finished || false,
  });
  const [tier, setTier] = useState(tournament.details?.tier || 'C');
  const [pageUrl, setPageUrl] = useState(tournament.page_url || '');

  const initialInfoRef = useRef(info);
  const initialResultsRef = useRef('[]');
  const initialTierRef = useRef(tier);
  const initialPageUrlRef = useRef(pageUrl);

  const fetchData = useCallback(async () => {
    setLoading(true);
    try {
      const res = await fetch(`/api/tournament_editor_details?tournamentId=${tournament.id}`);
      if (res.ok) {
        const data = await res.json();
        const members = data.members || [];
        setPlayers(members);
        initialResultsRef.current = JSON.stringify(mapResults(members));
        setCurrentUserId(data.current_user_id || null);
      }
    } catch (e) {
      console.error(e);
      addToast({ type: 'error', message: 'Nie udało się pobrać danych turnieju.' });
    } finally {
      setLoading(false);
    }
  }, [tournament.id, addToast]);

  useEffect(() => {
    if (!isOpen) return;
    const nextInfo = {
      tournament_id: tournament.id,
      displayed_name: tournament.displayed_name,
      displayed_date: tournament.details?.displayed_date || '',
      end_date: tournament.details?.end_date || '',
      finished: tournament.finished || false,
    };
    const nextTier = tournament.details?.tier || 'C';
    const nextUrl = tournament.page_url || '';

    setInfo(nextInfo);
    setTier(nextTier);
    setPageUrl(nextUrl);

    initialInfoRef.current = nextInfo;
    initialTierRef.current = nextTier;
    initialPageUrlRef.current = nextUrl;

    fetchData();
    // Only re-initialize modal state when opened or switching to a different tournament
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isOpen, tournament.id]);

  const requestConfirm = (title: string, message: string, onConfirm: () => void, confirmText = 'Zatwierdź') => {
    setConfirmConfig({ isOpen: true, title, message, onConfirm, confirmText });
  };

  const handleSave = async () => {
    setSaving(true);
    try {
      const results = mapResults(players);
      const initInfo = initialInfoRef.current;
      const hasGeneralChanges =
        info.displayed_name.trim() !== (initInfo.displayed_name || '').trim() ||
        info.displayed_date.trim() !== (initInfo.displayed_date || '').trim() ||
        info.end_date !== initInfo.end_date ||
        info.finished !== initInfo.finished ||
        JSON.stringify(results) !== initialResultsRef.current;
      const hasTierChanges = tier !== initialTierRef.current;
      const hasUrlChanges = isAdmin && normalizeTournamentUrl(pageUrl) !== normalizeTournamentUrl(initialPageUrlRef.current);

      let anySaved = false;

      const saveGeneral = async () => {
        const { ok, data } = await postJson('/api/tournament_save', {
          tournament_id: tournament.id,
          results,
          tournament_info: {
            displayed_name: info.displayed_name.trim(),
            displayed_date: info.displayed_date.trim(),
            end_date: info.end_date,
            finished: info.finished,
          },
        });
        if (!ok) {
          addToast({ type: 'error', message: data.error || 'Błąd podczas zapisywania.' });
          return false;
        }
        initialInfoRef.current = { ...info };
        initialResultsRef.current = JSON.stringify(results);
        anySaved = true;
        return true;
      };

      const saveTier = async () => {
        const { ok, data } = await postJson('/api/tournament_change_tier', {
          tournament_id: tournament.id,
          new_tier: tier,
        });
        if (!ok) {
          addToast({ type: 'error', message: data.error || 'Nie udało się zmienić tieru.' });
          return false;
        }
        initialTierRef.current = tier;
        anySaved = true;
        return true;
      };

      // If finishing the tournament while changing tier, update tier before marking finished.
      const runTierBeforeGeneral = hasTierChanges && hasGeneralChanges && !initInfo.finished && info.finished;

      if (runTierBeforeGeneral) {
        if (!(await saveTier())) return;
        if (!(await saveGeneral())) {
          onSuccess();
          return;
        }
      } else {
        if (hasGeneralChanges || (!hasTierChanges && !hasUrlChanges)) {
          if (!(await saveGeneral())) return;
        }
        if (hasTierChanges) {
          if (!(await saveTier())) {
            if (anySaved) onSuccess();
            return;
          }
        }
      }

      if (hasUrlChanges) {
        const { ok, data } = await postJson('/api/tournament_change_url', {
          tournament_id: tournament.id,
          page_url: pageUrl,
        });
        if (!ok) {
          if (anySaved) onSuccess();
          addToast({ type: 'error', message: data.error || 'Błąd podczas zapisywania linku.' });
          return;
        }
        const savedUrl = data.page_url || '';
        setPageUrl(savedUrl);
        initialPageUrlRef.current = savedUrl;
      }

      addToast({ type: 'success', message: 'Zapisano zmiany w turnieju.' });
      onSuccess();
      onClose();
    } catch (e) {
      addToast({ type: 'error', message: 'Błąd połączenia z serwerem.' });
    } finally {
      setSaving(false);
    }
  };

  const runAction = async (
    endpoint: string,
    payload: Record<string, any>,
    successMsg: string,
    errorMsg: string,
    afterSuccess: () => void = fetchData
  ) => {
    try {
      const { ok, data } = await postJson(endpoint, payload);
      if (ok) {
        addToast({ type: 'success', message: successMsg });
        afterSuccess();
      } else {
        addToast({ type: 'error', message: data.error || errorMsg });
      }
    } catch (e) {
      addToast({ type: 'error', message: 'Błąd połączenia z serwerem.' });
    }
  };

  const handleKick = (playerId: string) => {
    requestConfirm(
      'Wyrzuć gracza',
      `Czy na pewno chcesz wyrzucić gracza <b>${playerId}</b> z turnieju? Usunie to wszystkie jego wyniki.`,
      () => runAction('/api/tournament_kick_player', { tournament_id: tournament.id, target_player_id: playerId, player_id: playerId }, `Wyrzucono gracza ${playerId}.`, 'Błąd podczas wyrzucania gracza.'),
      'Wyrzuć'
    );
  };

  const handleRoleChange = (playerId: string, currentRole: string) => {
    const action = currentRole === 'manager' ? 'demote' : 'promote';
    const newRole = currentRole === 'manager' ? 'gracz' : 'manager';
    requestConfirm(
      'Zmień rolę',
      `Czy na pewno chcesz zmienić rolę gracza <b>${playerId}</b> na ${newRole}?`,
      () => runAction('/api/tournament_update_organizer_role', { tournament_id: tournament.id, target_player_id: playerId, action }, `Pomyślnie zmieniono uprawnienia gracza ${playerId}.`, 'Błąd podczas zmiany uprawnień.')
    );
  };

  const handleAttendanceChange = (playerId: string) =>
    runAction('/api/tournament_toggle_attendance', { tournament_id: tournament.id, target_player_id: playerId }, 'Zaktualizowano status obecności.', 'Błąd podczas zmiany statusu obecności.');

  const handleAddPlayer = (playerId: string) =>
    runAction('/api/tournament_add_player', { tournament_id: tournament.id, new_player_id: playerId }, `Dodano gracza ${playerId}.`, 'Nie udało się dodać gracza.');

  const handleDelete = () => {
    requestConfirm(
      'Usuń Turniej',
      `CZY NA PEWNO CHCESZ USUNĄĆ TURNIEJ <b>${tournament.displayed_name}</b>? To całkowicie usunie wszystkie jego wyniki.`,
      () => runAction('/api/tournament_delete', { tournament_id: tournament.id }, 'Usunięto turniej.', 'Błąd podczas usuwania turnieju.', onSuccess),
      'Usuń trwale'
    );
  };

  return {
    activeTab, setActiveTab, loading, saving,
    confirmConfig, setConfirmConfig, players, setPlayers, currentUserId,
    info, setInfo, tier, setTier, pageUrl, setPageUrl,
    handleSave, handleKick, handleRoleChange,
    handleAttendanceChange, handleAddPlayer, handleDelete,
  };
}
