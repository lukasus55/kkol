'use client';

import { useEffect, useState } from 'react';
import {
  buildEnrichedGames,
  type EnrichedSeasonGame,
  type EventResultsGroup,
  type PlayerAvatarMap,
  type SeasonEventItem,
  type StandingEntry,
} from '@/lib/2027/seasonData';
import {
  fetchSeason2027Snapshot,
  getCachedSeason2027,
} from '@/lib/2027/seasonCache';

export interface Season2027DataState {
  loading: boolean;
  standings: StandingEntry[];
  events: SeasonEventItem[];
  eventResults: EventResultsGroup[];
  players: PlayerAvatarMap;
  currentUserId: string | null;
  enrichedGames: EnrichedSeasonGame[];
}

const EMPTY_GAMES = buildEnrichedGames([], []);

export function useSeason2027Data(): Season2027DataState {
  const cached = getCachedSeason2027();
  const [loading, setLoading] = useState(!cached);
  const [state, setState] = useState(() => ({
    standings: cached?.standings ?? [],
    events: cached?.events ?? [],
    eventResults: cached?.eventResults ?? [],
    players: cached?.players ?? {},
    currentUserId: cached?.currentUserId ?? null,
    enrichedGames: cached?.enrichedGames ?? EMPTY_GAMES,
  }));

  useEffect(() => {
    let cancelled = false;

    fetchSeason2027Snapshot()
      .then((snapshot) => {
        if (!cancelled) {
          setState(snapshot);
        }
      })
      .catch((err) => {
        console.error('Failed to load Season 2027 data:', err);
      })
      .finally(() => {
        if (!cancelled) {
          setLoading(false);
        }
      });

    return () => {
      cancelled = true;
    };
  }, []);

  return {
    loading,
    ...state,
  };
}
