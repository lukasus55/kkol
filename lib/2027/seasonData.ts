import { SEASON_2027_GAMES, type Season2027Game } from './games';

export type GameIconKey =
  | 'szachy'
  | 'worms-wmd'
  | 'monopoly-f1'
  | 'skribbl-io'
  | 'kinect-adventures'
  | 'uno';

export interface StandingEntry {
  id: string;
  displayed_name: string;
  position: number | string;
  total_points: number;
}

export interface EventPlayerResult {
  player_id: string;
  displayed_name: string;
  position: number | null;
  points: number | string | null;
}

export interface EventResultsGroup {
  event_id: number;
  event_name: string;
  is_major_event: boolean;
  tournament_id: string;
  results: EventPlayerResult[];
}

export interface SeasonEventItem {
  id: number;
  tournament_id: string;
  creator_id: string;
  event_date: string;
  end_date: string | null;
  name: string;
  is_major: boolean;
}

export interface PlayerAvatarMap {
  [id: string]: {
    id: string;
    displayed_name: string;
    pfp_base64?: string;
  };
}

export interface EnrichedSeasonGame {
  game: Season2027Game;
  matchedEvent: SeasonEventItem | null;
  matchedResults: EventResultsGroup | null;
  hasResults: boolean;
  sortedResults: EventPlayerResult[];
}

function normalizeName(value: string): string {
  return value.trim().toLowerCase();
}

export function matchEventExact(
  gameName: string,
  events: SeasonEventItem[],
): SeasonEventItem | null {
  const target = normalizeName(gameName);
  const exactMatches = events.filter((ev) => normalizeName(ev.name) === target);
  if (exactMatches.length === 0) return null;

  const majorMatch = exactMatches.find((ev) => ev.is_major);
  return majorMatch ?? exactMatches[0];
}

export function matchResultsExact(
  gameName: string,
  matchedEvent: SeasonEventItem | null,
  eventResults: EventResultsGroup[],
): EventResultsGroup | null {
  if (matchedEvent) {
    const byId = eventResults.find((er) => er.event_id === matchedEvent.id);
    if (byId) return byId;
  }

  const target = normalizeName(gameName);
  const exactMatches = eventResults.filter(
    (er) => normalizeName(er.event_name) === target,
  );
  if (exactMatches.length === 0) return null;

  const majorMatch = exactMatches.find((er) => er.is_major_event);
  return majorMatch ?? exactMatches[0];
}

export function buildEnrichedGames(
  events: SeasonEventItem[],
  eventResults: EventResultsGroup[],
): EnrichedSeasonGame[] {
  const enriched = SEASON_2027_GAMES.map((game) => {
    const matchedEvent = matchEventExact(game.name, events);
    const matchedResults = matchResultsExact(
      game.name,
      matchedEvent,
      eventResults,
    );

    const rawResults = matchedResults?.results ?? [];
    const hasResults = rawResults.some(
      (r) => r.points !== null && r.points !== undefined,
    );

    const sortedResults = hasResults
      ? [...rawResults].sort((a, b) => {
          const posA = a.position ?? 99;
          const posB = b.position ?? 99;
          if (posA !== posB) return posA - posB;
          return Number(b.points ?? 0) - Number(a.points ?? 0);
        })
      : [];

    return {
      game,
      matchedEvent,
      matchedResults,
      hasResults,
      sortedResults,
    };
  });

  return enriched.sort((a, b) => {
    const timeA = a.matchedEvent?.event_date
      ? new Date(a.matchedEvent.event_date).getTime()
      : Number.NaN;
    const timeB = b.matchedEvent?.event_date
      ? new Date(b.matchedEvent.event_date).getTime()
      : Number.NaN;

    const hasDateA = !Number.isNaN(timeA);
    const hasDateB = !Number.isNaN(timeB);

    if (hasDateA && hasDateB && timeA !== timeB) {
      return timeA - timeB;
    }
    if (hasDateA !== hasDateB) {
      return hasDateA ? -1 : 1;
    }
    return a.game.order - b.game.order;
  });
}

export function formatFullPolishDate(isoDate: string): string {
  const date = new Date(isoDate);
  if (Number.isNaN(date.getTime())) return '';
  return new Intl.DateTimeFormat('pl-PL', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  }).format(date);
}

export function formatPolishDateTime(isoDate: string): string {
  const date = new Date(isoDate);
  if (Number.isNaN(date.getTime())) return '';
  return new Intl.DateTimeFormat('pl-PL', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  }).format(date);
}

export function formatPointsValue(
  points: number | string | null | undefined,
): string {
  if (points === null || points === undefined) return '-';
  const num = Number.parseFloat(String(points));
  if (Number.isNaN(num)) return '-';
  return Number.isInteger(num) ? String(num) : num.toFixed(1);
}
