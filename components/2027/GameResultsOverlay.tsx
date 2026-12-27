import type { EventPlayerResult, PlayerAvatarMap } from '@/lib/2027/seasonData';
import { formatPointsValue } from '@/lib/2027/seasonData';

interface GameResultsOverlayProps {
  results: EventPlayerResult[];
  players: PlayerAvatarMap;
  variant?: 'overlay' | 'inline';
}

export function GameResultsOverlay({
  results,
  players,
  variant = 'overlay',
}: GameResultsOverlayProps) {
  if (results.length === 0) return null;

  const isOverlay = variant === 'overlay';

  return (
    <div
      className={
        isOverlay
          ? 'hidden lg:block absolute bottom-3 right-3 w-52 bg-white/80 backdrop-blur-sm rounded-sm overflow-hidden'
          : 'lg:hidden mt-3 bg-bg-200 rounded-sm divide-y divide-bg-300 overflow-hidden'
      }
    >
      <div className={isOverlay ? 'divide-y divide-black/10' : 'divide-y divide-bg-300'}>
        {results.slice(0, 4).map((res) => {
          const player = players[res.player_id];
          const avatarSrc = player?.pfp_base64
            ? `data:image/webp;base64,${player.pfp_base64}`
            : '/img/default_pfp.webp';

          return (
            <div
              key={res.player_id}
              className={`flex items-center justify-between gap-2 text-xs ${
                isOverlay ? 'px-2.5 py-1.5' : 'px-3 py-2'
              }`}
            >
              <div className="flex items-center gap-1.5 min-w-0">
                <span
                  className={`w-3.5 text-[11px] font-semibold text-center shrink-0 ${
                    isOverlay ? 'text-zinc-600' : 'text-text-500'
                  }`}
                >
                  {res.position ?? '-'}
                </span>
                <img
                  src={avatarSrc}
                  alt={res.displayed_name}
                  className="w-4 h-4 rounded-full object-cover shrink-0"
                />
                <span
                  className={`font-medium truncate ${
                    isOverlay ? 'text-zinc-900' : 'text-text-900'
                  }`}
                >
                  {res.displayed_name}
                </span>
              </div>
              <span
                className={`font-semibold shrink-0 ${
                  isOverlay ? 'text-zinc-900' : 'text-text-900'
                }`}
              >
                {formatPointsValue(res.points)}
                {!isOverlay ? ' pkt' : ''}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
