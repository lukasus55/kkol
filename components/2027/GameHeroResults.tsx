'use client';

import { useSeason2027Data } from '@/components/2027/home/useSeason2027Data';
import { GameResultsOverlay } from './GameResultsOverlay';

interface GameHeroResultsProps {
  gameName: string;
  variant: 'overlay' | 'inline';
}

export function GameHeroResults({ gameName, variant }: GameHeroResultsProps) {
  const { enrichedGames, players } = useSeason2027Data();
  const entry = enrichedGames.find((g) => g.game.name === gameName);

  if (!entry?.hasResults || entry.sortedResults.length === 0) {
    return null;
  }

  return (
    <GameResultsOverlay
      results={entry.sortedResults}
      players={players}
      variant={variant}
    />
  );
}
