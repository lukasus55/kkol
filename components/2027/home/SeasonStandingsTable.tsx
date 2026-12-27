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
    <section id="tabela" aria-labelledby="standings-heading" className="mt-10">
      <h2
        id="standings-heading"
        className="text-lg font-bold tracking-tight text-text-900 mb-2"
      >
        Tabela
      </h2>

      <div className="w-full overflow-x-auto">
        <table className="w-full text-left text-sm border-collapse">
          <thead>
            <tr className="border-b border-bg-300 text-xs text-text-500">
              <th className="py-1.5 pl-2 pr-2 text-center w-8 font-medium">#</th>
              <th className="py-1.5 px-2 font-medium">Gracz</th>
              {games.map((entry, idx) => {
                const isSelected = idx === activeGameIndex;
                return (
                  <th
                    key={entry.game.slug}
                    className={`py-1 px-1 text-center hidden md:table-cell w-12 transition-colors ${
                      isSelected ? 'bg-bg-200 text-text-900' : ''
                    }`}
                  >
                    <Link
                      href={`/2027/${entry.game.slug}`}
                      title={entry.game.name}
                      aria-label={`${entry.game.name} — przejdź do szczegółów`}
                      onMouseEnter={() => onSelectGame(idx)}
                      onFocus={() => onSelectGame(idx)}
                      className={`inline-flex items-center justify-center h-8 w-8 rounded-sm transition-colors hover:bg-bg-300 hover:text-text-900 ${
                        isSelected ? 'text-text-900' : 'text-text-500'
                      }`}
                    >
                      <GameIcon slug={entry.game.slug} className="w-[18px] h-[18px]" />
                    </Link>
                  </th>
                );
              })}
              <th className="py-1.5 pl-2 pr-2 text-right font-medium w-16">
                Suma
              </th>
            </tr>
          </thead>

          <tbody>
            {loading ? (
              Array.from({ length: 4 }).map((_, rowIdx) => (
                <tr key={rowIdx} className="border-b border-bg-300 animate-pulse">
                  <td className="py-2.5 pl-2 pr-2 text-center">
                    <div className="w-3.5 h-3 bg-bg-200 rounded-sm mx-auto" />
                  </td>
                  <td className="py-2.5 px-2">
                    <div className="flex items-center gap-2">
                      <div className="w-5 h-5 rounded-full bg-bg-200 shrink-0" />
                      <div className="h-3 bg-bg-200 rounded-sm w-24" />
                    </div>
                  </td>
                  {games.map((entry) => (
                    <td
                      key={entry.game.slug}
                      className="py-2.5 px-1 hidden md:table-cell"
                    >
                      <div className="w-4 h-3 bg-bg-200 rounded-sm mx-auto" />
                    </td>
                  ))}
                  <td className="py-2.5 pl-2 pr-2 text-right">
                    <div className="w-5 h-3 bg-bg-200 rounded-sm ml-auto" />
                  </td>
                </tr>
              ))
            ) : computedRows.length === 0 ? (
              <tr>
                <td
                  colSpan={3 + games.length}
                  className="py-6 text-center text-sm text-text-500 border-b border-bg-300"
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
                    className={`border-b border-bg-300 transition-colors ${
                      isCurrentUser ? 'bg-bg-200' : ''
                    }`}
                  >
                    <td className="py-2.5 pl-2 pr-2 text-center text-xs font-semibold text-text-500">
                      {player.computedPosition}
                    </td>

                    <td className="py-2.5 px-2">
                      <div className="flex items-center gap-2 min-w-0">
                        <img
                          src={avatarSrc}
                          alt={player.displayed_name}
                          className="w-5 h-5 rounded-full object-cover shrink-0"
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
                          className={`py-2.5 px-1 text-center text-sm font-medium hidden md:table-cell transition-colors ${
                            isSelected
                              ? 'bg-bg-200 text-text-900'
                              : 'text-text-500'
                          }`}
                        >
                          {formatPointsValue(res?.points)}
                        </td>
                      );
                    })}

                    <td className="py-2.5 pl-2 pr-2 text-right font-bold text-text-900">
                      {formatPointsValue(player.computedTotal)}
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>
    </section>
  );
}
