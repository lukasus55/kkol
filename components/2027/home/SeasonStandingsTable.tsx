'use client';

import Link from 'next/link';
import type {
  EnrichedSeasonGame,
  PlayerAvatarMap,
  StandingEntry,
} from '@/lib/2027/seasonData';
import { formatPointsValue } from '@/lib/2027/seasonData';
import { GameIcon } from './GameIcon';

interface SeasonStandingsTableProps {
  loading: boolean;
  standings: StandingEntry[];
  games: EnrichedSeasonGame[];
  players: PlayerAvatarMap;
  currentUserId: string | null;
  activeGameIndex: number;
  onSelectGame: (index: number) => void;
}

interface ComputedStandingRow extends StandingEntry {
  computedTotal: number;
  computedPosition: number | string;
}

function computeStandingsFromEvents(
  standings: StandingEntry[],
  games: EnrichedSeasonGame[],
): ComputedStandingRow[] {
  const anyPointsExist = games.some((entry) => entry.hasResults);

  const rows = standings.map((player) => {
    let sum = 0;
    let hasPlayerPoints = false;

    for (const entry of games) {
      const res = entry.matchedResults?.results.find(
        (r) => r.player_id === player.id,
      );
      if (res?.points !== null && res?.points !== undefined) {
        const parsed = Number.parseFloat(String(res.points));
        if (!Number.isNaN(parsed)) {
          sum += parsed;
          hasPlayerPoints = true;
        }
      }
    }

    const fallbackTotal = Number.parseFloat(String(player.total_points ?? 0));
    const computedTotal = anyPointsExist
      ? sum
      : Number.isNaN(fallbackTotal)
        ? 0
        : fallbackTotal;

    return {
      ...player,
      computedTotal: hasPlayerPoints ? sum : computedTotal,
      computedPosition: player.position,
    };
  });

  if (!anyPointsExist) {
    return rows;
  }

  const sorted = [...rows].sort((a, b) => {
    if (b.computedTotal !== a.computedTotal) {
      return b.computedTotal - a.computedTotal;
    }
    return a.displayed_name.localeCompare(b.displayed_name, 'pl');
  });

  let currentRank = 1;
  return sorted.map((row, idx) => {
    if (idx > 0 && row.computedTotal < sorted[idx - 1].computedTotal) {
      currentRank = idx + 1;
    }
    return {
      ...row,
      computedPosition: currentRank,
    };
  });
}

export function SeasonStandingsTable({
  loading,
  standings,
  games,
  players,
  currentUserId,
  activeGameIndex,
  onSelectGame,
}: SeasonStandingsTableProps) {
  const computedRows = computeStandingsFromEvents(standings, games);

  return (
    <section id="tabela" aria-labelledby="standings-heading" className="mt-12">
      <h2
        id="standings-heading"
        className="text-xl font-bold tracking-tight text-text-900 mb-4"
      >
        Tabela
      </h2>

      <div className="bg-bg-200 rounded-md overflow-hidden">
        <div className="w-full overflow-x-auto">
          <table className="w-full text-left text-sm border-collapse">
            <thead>
              <tr className="border-b border-bg-300 text-xs text-text-500">
                <th className="py-3 pl-4 pr-2 text-center w-10 font-medium">#</th>
                <th className="py-3 px-3 font-medium">Gracz</th>
                {games.map((entry, idx) => {
                  const isSelected = idx === activeGameIndex;
                  return (
                    <th
                      key={entry.game.slug}
                      className={`py-2 px-1 text-center hidden md:table-cell w-14 transition-colors ${
                        isSelected ? 'bg-bg-300 text-text-900' : ''
                      }`}
                    >
                      <Link
                        href={`/2027/${entry.game.slug}`}
                        title={entry.game.name}
                        aria-label={`${entry.game.name} — przejdź do szczegółów`}
                        onMouseEnter={() => onSelectGame(idx)}
                        onFocus={() => onSelectGame(idx)}
                        className={`inline-flex items-center justify-center h-9 w-9 rounded-md transition-colors hover:bg-bg-300 hover:text-text-900 ${
                          isSelected ? 'text-text-900' : 'text-text-500'
                        }`}
                      >
                        <GameIcon slug={entry.game.slug} className="w-5 h-5" />
                      </Link>
                    </th>
                  );
                })}
                <th className="py-3 pl-3 pr-5 text-right font-medium w-20">
                  Suma
                </th>
              </tr>
            </thead>

            <tbody className="divide-y divide-bg-300">
              {loading ? (
                Array.from({ length: 4 }).map((_, rowIdx) => (
                  <tr key={rowIdx} className="animate-pulse">
                    <td className="py-3.5 pl-4 pr-2 text-center">
                      <div className="w-4 h-3.5 bg-bg-300 rounded mx-auto" />
                    </td>
                    <td className="py-3.5 px-3">
                      <div className="flex items-center gap-2.5">
                        <div className="w-6 h-6 rounded-full bg-bg-300 shrink-0" />
                        <div className="h-3.5 bg-bg-300 rounded w-28" />
                      </div>
                    </td>
                    {games.map((entry) => (
                      <td
                        key={entry.game.slug}
                        className="py-3.5 px-2 hidden md:table-cell"
                      >
                        <div className="w-4 h-3.5 bg-bg-300 rounded mx-auto" />
                      </td>
                    ))}
                    <td className="py-3.5 pl-3 pr-5 text-right">
                      <div className="w-6 h-3.5 bg-bg-300 rounded ml-auto" />
                    </td>
                  </tr>
                ))
              ) : computedRows.length === 0 ? (
                <tr>
                  <td
                    colSpan={3 + games.length}
                    className="py-8 text-center text-sm text-text-500"
                  >
                    Tabela sezonu 2027 nie zawiera jeszcze wyników.
                  </td>
                </tr>
              ) : (
                computedRows.map((player) => {
                  const pData = players[player.id];
                  const avatarSrc = pData?.pfp_base64
                    ? `data:image/webp;base64,${pData.pfp_base64}`
                    : '/img/default_pfp.webp';
                  const isCurrentUser = currentUserId === player.id;

                  return (
                    <tr
                      key={player.id}
                      className={`transition-colors ${
                        isCurrentUser ? 'bg-bg-300' : ''
                      }`}
                    >
                      <td className="py-3.5 pl-4 pr-2 text-center font-semibold text-text-500">
                        {player.computedPosition}
                      </td>

                      <td className="py-3.5 px-3">
                        <div className="flex items-center gap-2.5 min-w-0">
                          <img
                            src={avatarSrc}
                            alt={player.displayed_name}
                            className="w-6 h-6 rounded-full object-cover shrink-0"
                          />
                          <Link
                            href={`/player/${player.id}`}
                            className="font-medium text-text-900 hover:underline underline-offset-2 truncate"
                          >
                            {player.displayed_name}
                          </Link>
                        </div>
                      </td>

                      {games.map((entry, idx) => {
                        const res = entry.matchedResults?.results.find(
                          (r) => r.player_id === player.id,
                        );
                        const isSelected = idx === activeGameIndex;
                        return (
                          <td
                            key={entry.game.slug}
                            className={`py-3.5 px-2 text-center font-medium hidden md:table-cell transition-colors ${
                              isSelected
                                ? 'bg-bg-300 text-text-900'
                                : 'text-text-500'
                            }`}
                          >
                            {formatPointsValue(res?.points)}
                          </td>
                        );
                      })}

                      <td className="py-3.5 pl-3 pr-5 text-right font-bold text-text-900">
                        {formatPointsValue(player.computedTotal)}
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
