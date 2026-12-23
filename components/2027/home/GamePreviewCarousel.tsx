'use client';

import {
  ArrowRight,
  Calendar,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';
import type { EnrichedSeasonGame, PlayerAvatarMap } from '@/lib/2027/seasonData';
import {
  formatFullPolishDate,
  formatPointsValue,
  formatPolishDateTime,
} from '@/lib/2027/seasonData';
import { Button } from '@/components/ui/Button';
import { LinkButton } from '@/components/ui/LinkButton';

interface GamePreviewCarouselProps {
  games: EnrichedSeasonGame[];
  activeIndex: number;
  players: PlayerAvatarMap;
  onSelect: (index: number) => void;
}

export function GamePreviewCarousel({
  games,
  activeIndex,
  players,
  onSelect,
}: GamePreviewCarouselProps) {
  const handlePrev = () => {
    onSelect((activeIndex - 1 + games.length) % games.length);
  };

  const handleNext = () => {
    onSelect((activeIndex + 1) % games.length);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      handleNext();
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      handlePrev();
    }
  };

  const activeEntry = games[activeIndex];

  return (
    <div onKeyDown={handleKeyDown}>
      <div className="bg-bg-200 rounded-md overflow-hidden">
        <div className="relative overflow-hidden">
          <div
            className="flex transition-transform duration-300 ease-out"
            style={{ transform: `translateX(-${activeIndex * 100}%)` }}
          >
            {games.map((entry) => {
              const { game, matchedEvent, hasResults, sortedResults } = entry;

              return (
                <div
                  key={game.slug}
                  role="tabpanel"
                  id={`game-panel-${game.slug}`}
                  className="w-full shrink-0"
                >
                  <div className="relative h-60 sm:h-80 lg:h-[430px] w-full bg-bg-300 overflow-hidden">
                    {game.heroImage ? (
                      <img
                        src={game.heroImage.src}
                        alt={game.heroImage.alt}
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <div className="w-full h-full bg-bg-300" />
                    )}

                    {hasResults && (
                      <div className="hidden lg:block absolute bottom-3 right-3 w-52 bg-white/80 backdrop-blur-sm rounded-md overflow-hidden">
                        <div className="divide-y divide-black/10">
                          {sortedResults.slice(0, 4).map((res) => {
                            const player = players[res.player_id];
                            const avatarSrc = player?.pfp_base64
                              ? `data:image/webp;base64,${player.pfp_base64}`
                              : '/img/default_pfp.webp';

                            return (
                              <div
                                key={res.player_id}
                                className="flex items-center justify-between gap-2 px-2.5 py-1.5 text-xs"
                              >
                                <div className="flex items-center gap-1.5 min-w-0">
                                  <span className="w-3.5 text-[11px] font-semibold text-zinc-600 text-center shrink-0">
                                    {res.position ?? '-'}
                                  </span>
                                  <img
                                    src={avatarSrc}
                                    alt={res.displayed_name}
                                    className="w-4 h-4 rounded-full object-cover shrink-0"
                                  />
                                  <span className="font-medium text-zinc-900 truncate">
                                    {res.displayed_name}
                                  </span>
                                </div>
                                <span className="font-semibold text-zinc-900 shrink-0">
                                  {formatPointsValue(res.points)}
                                </span>
                              </div>
                            );
                          })}
                        </div>
                      </div>
                    )}
                  </div>

                  <div className="px-5 py-4 sm:px-6 sm:py-5 flex flex-wrap items-center justify-between gap-4">
                    <div className="min-w-0">
                      <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-text-900 leading-tight">
                        {game.name}
                      </h2>

                      <p className="mt-1 inline-flex items-center gap-1.5 text-sm text-text-500">
                        <Calendar className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                        <span>
                          {hasResults && matchedEvent?.event_date
                            ? formatFullPolishDate(matchedEvent.event_date)
                            : matchedEvent?.event_date
                              ? formatPolishDateTime(matchedEvent.event_date)
                              : 'Termin nieustalony'}
                        </span>
                      </p>
                    </div>

                    <LinkButton
                      href={`/2027/${game.slug}`}
                      variant="primary"
                      size="md"
                      className="shrink-0"
                    >
                      <span>Szczegóły</span>
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </LinkButton>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {activeEntry?.hasResults && (
        <div className="lg:hidden mt-3 bg-bg-200 rounded-md divide-y divide-bg-300 overflow-hidden">
          {activeEntry.sortedResults.slice(0, 4).map((res) => {
            const player = players[res.player_id];
            const avatarSrc = player?.pfp_base64
              ? `data:image/webp;base64,${player.pfp_base64}`
              : '/img/default_pfp.webp';

            return (
              <div
                key={res.player_id}
                className="flex items-center justify-between gap-2 px-3 py-2 text-xs"
              >
                <div className="flex items-center gap-2 min-w-0">
                  <span className="w-4 text-[11px] font-semibold text-text-500 text-center shrink-0">
                    {res.position ?? '-'}
                  </span>
                  <img
                    src={avatarSrc}
                    alt={res.displayed_name}
                    className="w-4 h-4 rounded-full object-cover shrink-0"
                  />
                  <span className="font-medium text-text-900 truncate">
                    {res.displayed_name}
                  </span>
                </div>
                <span className="font-semibold text-text-900 shrink-0">
                  {formatPointsValue(res.points)} pkt
                </span>
              </div>
            );
          })}
        </div>
      )}

      <div className="mt-3 flex items-center justify-between gap-3">
        <div
          role="tablist"
          aria-label="Nawigacja karuzeli konkurencji"
          className="flex items-center gap-1.5"
        >
          {games.map((entry, idx) => {
            const isActive = idx === activeIndex;
            return (
              <Button
                key={entry.game.slug}
                type="button"
                variant="ghost"
                size="icon"
                role="tab"
                aria-selected={isActive}
                aria-controls={`game-panel-${entry.game.slug}`}
                aria-label={`Pokaż ${entry.game.name}`}
                onClick={() => onSelect(idx)}
                className={`!h-2.5 !p-0 !rounded-sm transition-all ${
                  isActive
                    ? '!w-7 !bg-zinc-900 hover:!bg-zinc-900'
                    : '!w-2.5 !bg-bg-400 hover:!bg-bg-500'
                }`}
              />
            );
          })}
        </div>

        <div className="flex items-center gap-1 shrink-0">
          <Button
            type="button"
            variant="ghost"
            size="icon"
            aria-label="Poprzednia konkurencja"
            onClick={handlePrev}
          >
            <ChevronLeft className="w-4 h-4" aria-hidden="true" />
          </Button>
          <Button
            type="button"
            variant="ghost"
            size="icon"
            aria-label="Następna konkurencja"
            onClick={handleNext}
          >
            <ChevronRight className="w-4 h-4" aria-hidden="true" />
          </Button>
        </div>
      </div>
    </div>
  );
}
