'use client';

import { Calendar } from 'lucide-react';
import type {
  EnrichedSeasonGame,
  SeasonEventItem,
} from '@/lib/2027/seasonData';
import { formatFullPolishDate } from '@/lib/2027/seasonData';

interface SeasonScheduleListProps {
  events: SeasonEventItem[];
  games: EnrichedSeasonGame[];
  onSelectGame: (index: number) => void;
}

export function SeasonScheduleList({
  events,
  games,
  onSelectGame,
}: SeasonScheduleListProps) {
  if (events.length === 0) return null;

  const sortedEvents = [...events].sort(
    (a, b) =>
      new Date(a.event_date).getTime() - new Date(b.event_date).getTime(),
  );

  return (
    <section aria-labelledby="schedule-heading" className="mt-12">
      <h2
        id="schedule-heading"
        className="text-xl font-bold tracking-tight text-text-900 mb-4"
      >
        Harmonogram
      </h2>

      <ul className="bg-bg-200 rounded-md divide-y divide-bg-300 overflow-hidden">
        {sortedEvents.map((ev) => {
          const matchedGameIndex = games.findIndex(
            (g) => g.matchedEvent?.id === ev.id,
          );
          const isInteractive = matchedGameIndex !== -1;

          const content = (
            <div className="flex flex-wrap items-center justify-between gap-3 px-4 py-3.5">
              <div className="flex items-center gap-3 min-w-0">
                <Calendar
                  className="w-4 h-4 text-text-500 shrink-0"
                  aria-hidden="true"
                />
                <span className="font-medium text-text-900 truncate">
                  {ev.name}
                </span>
              </div>

              <span className="text-sm text-text-500 shrink-0">
                {formatFullPolishDate(ev.event_date)}
              </span>
            </div>
          );

          if (!isInteractive) {
            return <li key={ev.id}>{content}</li>;
          }

          return (
            <li key={ev.id}>
              <a
                href="#konkurencje"
                onClick={() => onSelectGame(matchedGameIndex)}
                className="block hover:bg-bg-300 transition-colors"
              >
                {content}
              </a>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
