'use client';

import { useEffect, useMemo, useState } from 'react';
import {
  buildEnrichedGames,
  type EnrichedSeasonGame,
  type EventResultsGroup,
  type PlayerAvatarMap,
  type SeasonEventItem,
  type StandingEntry,
} from '@/lib/2027/seasonData';

export interface Season2027DataState {
  loading: boolean;
  standings: StandingEntry[];
  events: SeasonEventItem[];
  eventResults: EventResultsGroup[];
  players: PlayerAvatarMap;
  currentUserId: string | null;
  enrichedGames: EnrichedSeasonGame[];
}

export function useSeason2027Data(): Season2027DataState {
  const [loading, setLoading] = useState(true);
  const [standings, setStandings] = useState<StandingEntry[]>([]);
  const [events, setEvents] = useState<SeasonEventItem[]>([]);
  const [eventResults, setEventResults] = useState<EventResultsGroup[]>([]);
  const [players, setPlayers] = useState<PlayerAvatarMap>({});
  const [currentUserId, setCurrentUserId] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;

    async function load() {
      try {
        const [tRes, erRes, evRes, pRes, meRes] = await Promise.all([
          fetch('/api/tournaments?id=kol2027'),
          fetch('/api/event_results?tournament=kol2027'),
          fetch('/api/events?tournament=kol2027&format=list'),
          fetch('/api/players'),
          fetch('/api/me').catch(() => null),
        ]);

        if (cancelled) return;

        const [tData, erData, evData, pData] = (await Promise.all([
          tRes.ok ? tRes.json() : {},
          erRes.ok ? erRes.json() : [],
          evRes.ok ? evRes.json() : [],
          pRes.ok ? pRes.json() : {},
        ])) as [
          Record<
            string,
            {
              standings?: StandingEntry[];
              details?: { displayed_date?: string };
            }
          >,
          EventResultsGroup[],
          SeasonEventItem[],
          PlayerAvatarMap,
        ];

        if (meRes && meRes.ok) {
          const meData = await meRes.json();
          if (!cancelled && meData?.user?.id) {
            setCurrentUserId(meData.user.id);
          }
        }

        if (cancelled) return;

        const tournament = tData?.kol2027;
        if (tournament?.standings) {
          setStandings(tournament.standings);
        }
        if (Array.isArray(erData)) {
          setEventResults(erData);
        }
        if (Array.isArray(evData)) {
          setEvents(evData);
        }
        if (pData && typeof pData === 'object') {
          setPlayers(pData);
        }
      } catch (err) {
        console.error('Failed to load Season 2027 data:', err);
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    }

    load();
    return () => {
      cancelled = true;
    };
  }, []);

  const enrichedGames = useMemo(
    () => buildEnrichedGames(events, eventResults),
    [events, eventResults],
  );

  return {
    loading,
    standings,
    events,
    eventResults,
    players,
    currentUserId,
    enrichedGames,
  };
}
