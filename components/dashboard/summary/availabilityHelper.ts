import { LiveAvailabilityStatus, SummaryFriendAvailability } from './types';

function timeToHours(timeStr?: string): number {
  const [h, m] = (timeStr || '0:0').split(':').map(Number);
  return (h || 0) + (m || 0) / 60;
}

function formatHours(hourNum: number): string {
  const totalMinutes = Math.round(hourNum * 60);
  const h = Math.floor(totalMinutes / 60);
  const m = totalMinutes % 60;
  return `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}`;
}

export interface LiveAvailabilityInfo {
  status: LiveAvailabilityStatus;
  until: string | null;
  nextStart: string | null;
}

export function computeLiveStatusWithTimeframe(
  playerId: string,
  defaults: any[],
  overrides: any[],
  now: Date = new Date()
): LiveAvailabilityInfo {
  const currentDayStr = now.toISOString().split('T')[0];
  const currentDayOfWeek = now.getDay() === 0 ? 7 : now.getDay();
  const currentHourNum = now.getHours() + now.getMinutes() / 60;

  const playerOverrides = overrides.filter(
    (o) => o.player_id === playerId && o.specific_date?.split('T')[0] === currentDayStr
  );

  const rawBlocks =
    playerOverrides.length > 0
      ? playerOverrides
      : defaults.filter((d) => d.player_id === playerId && d.day_of_week === currentDayOfWeek);

  const blocks = rawBlocks
    .filter((b) => !(b.start_time === '00:00:00' && b.end_time === '00:00:00'))
    .map((b) => ({
      sh: timeToHours(b.start_time),
      eh: timeToHours(b.end_time),
      status: b.status as LiveAvailabilityStatus,
    }))
    .filter((b) => b.eh > b.sh)
    .sort((a, b) => a.sh - b.sh);

  const activeIdx = blocks.findIndex((b) => currentHourNum >= b.sh && currentHourNum < b.eh);
  if (activeIdx >= 0) {
    const active = blocks[activeIdx];
    let mergedEnd = active.eh;
    for (let i = activeIdx + 1; i < blocks.length; i++) {
      if (blocks[i].status === active.status && blocks[i].sh <= mergedEnd + 0.01) {
        mergedEnd = Math.max(mergedEnd, blocks[i].eh);
      } else {
        break;
      }
    }
    return {
      status: active.status,
      until: formatHours(mergedEnd),
      nextStart: null,
    };
  }

  const nextBlock = blocks.find(
    (b) => b.sh > currentHourNum && (b.status === 'available' || b.status === 'maybe')
  );

  return {
    status: 'unavailable',
    until: null,
    nextStart: nextBlock ? formatHours(nextBlock.sh) : null,
  };
}

export function computeLiveStatus(
  playerId: string,
  defaults: any[],
  overrides: any[],
  now: Date = new Date()
): LiveAvailabilityStatus {
  return computeLiveStatusWithTimeframe(playerId, defaults, overrides, now).status;
}

export function getStatusDetails(status: LiveAvailabilityStatus) {
  switch (status) {
    case 'available':
      return {
        label: 'Dostępny',
        dotClass: 'bg-emerald-400',
        textClass: 'text-emerald-400 font-medium',
      };
    case 'maybe':
      return {
        label: 'Być może',
        dotClass: 'bg-amber-400',
        textClass: 'text-amber-400 font-medium',
      };
    case 'unavailable':
    default:
      return {
        label: 'Niedostępny',
        dotClass: 'bg-text-500',
        textClass: 'text-text-500 font-medium',
      };
  }
}

export async function fetchAvailabilitySummary(user: any): Promise<{
  userStatus: LiveAvailabilityStatus;
  userStatusInfo: LiveAvailabilityInfo;
  friends: SummaryFriendAvailability[];
}> {
  try {
    const [ownRes, sharedRes] = await Promise.all([
      fetch('/api/availability_get').catch(() => null),
      fetch('/api/availability_shared').catch(() => null),
    ]);

    let userStatusInfo: LiveAvailabilityInfo = { status: 'unavailable', until: null, nextStart: null };
    if (ownRes && ownRes.ok) {
      const ownData = await ownRes.json();
      userStatusInfo = computeLiveStatusWithTimeframe(user.id, ownData.defaults || [], ownData.overrides || []);
    }

    let friends: SummaryFriendAvailability[] = [];
    if (sharedRes && sharedRes.ok) {
      const sharedData = await sharedRes.json();
      const rawFriends = sharedData.friends || [];
      const defaults = sharedData.defaults || [];
      const overrides = sharedData.overrides || [];

      friends = rawFriends.map((f: any) => ({
        id: f.id,
        displayed_name: f.displayed_name,
        pfpSrc: f.pfp_base64
          ? (f.pfp_base64.startsWith('data:image') ? f.pfp_base64 : 'data:image/jpeg;base64,' + f.pfp_base64)
          : '/img/default_pfp.webp',
        status: computeLiveStatus(f.id, defaults, overrides),
      }));

      const priority: Record<LiveAvailabilityStatus, number> = {
        available: 0,
        maybe: 1,
        unavailable: 2,
      };
      friends.sort((a, b) => (priority[a.status] ?? 2) - (priority[b.status] ?? 2));
    }

    return { userStatus: userStatusInfo.status, userStatusInfo, friends };
  } catch {
    return {
      userStatus: 'unavailable',
      userStatusInfo: { status: 'unavailable', until: null, nextStart: null },
      friends: [],
    };
  }
}
