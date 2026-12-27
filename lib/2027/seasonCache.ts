import {
  buildEnrichedGames,
  type EnrichedSeasonGame,
  type EventResultsGroup,
  type PlayerAvatarMap,
  type SeasonEventItem,
  type StandingEntry,
} from './seasonData';

export interface Season2027Snapshot {
  standings: StandingEntry[];
  events: SeasonEventItem[];
  eventResults: EventResultsGroup[];
  players: PlayerAvatarMap;
  currentUserId: string | null;
  enrichedGames: EnrichedSeasonGame[];
}

let cachedSnapshot: Season2027Snapshot | null = null;
let inflightPromise: Promise<Season2027Snapshot> | null = null;

export function getCachedSeason2027(): Season2027Snapshot | null {
  return cachedSnapshot;
}

export async function fetchSeason2027Snapshot(
  force = false,
): Promise<Season2027Snapshot> {
  if (!force && inflightPromise) {
    return inflightPromise;
  }

  inflightPromise = (async () => {
    const [tRes, erRes, evRes, pRes, meRes] = await Promise.all([
      fetch('/api/tournaments?id=kol2027'),
      fetch('/api/event_results?tournament=kol2027'),
      fetch('/api/events?tournament=kol2027&format=list'),
      fetch('/api/players'),
      fetch('/api/me').catch(() => null),
    ]);

    const [tData, erData, evData, pData] = (await Promise.all([
      tRes.ok ? tRes.json() : {},
      erRes.ok ? erRes.json() : [],
      evRes.ok ? evRes.json() : [],
      pRes.ok ? pRes.json() : {},
    ])) as [
      Record<string, { standings?: StandingEntry[] }>,
      EventResultsGroup[],
      SeasonEventItem[],
      PlayerAvatarMap,
    ];

    let currentUserId: string | null = null;
    if (meRes && meRes.ok) {
      const meData = await meRes.json();
      if (meData?.user?.id) {
        currentUserId = meData.user.id;
      }
    }

    const standings = tData?.kol2027?.standings ?? [];
    const events = Array.isArray(evData) ? evData : [];
    const eventResults = Array.isArray(erData) ? erData : [];
    const players = pData && typeof pData === 'object' ? pData : {};
    const enrichedGames = buildEnrichedGames(events, eventResults);

    const snapshot: Season2027Snapshot = {
      standings,
      events,
      eventResults,
      players,
      currentUserId,
      enrichedGames,
    };

    cachedSnapshot = snapshot;
    return snapshot;
  })();

  try {
    return await inflightPromise;
  } finally {
    inflightPromise = null;
  }
}
