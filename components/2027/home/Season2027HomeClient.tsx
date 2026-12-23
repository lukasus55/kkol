'use client';

import { useState } from 'react';
import { SeasonLogo2027 } from '@/components/2027/SeasonLogo2027';
import { useSeason2027Data } from './useSeason2027Data';
import { GamePreviewCarousel } from './GamePreviewCarousel';
import { SeasonStandingsTable } from './SeasonStandingsTable';
import { SeasonScheduleList } from './SeasonScheduleList';

export function Season2027HomeClient() {
  const [activeGameIndex, setActiveGameIndex] = useState(0);
  const {
    loading,
    standings,
    events,
    players,
    currentUserId,
    enrichedGames,
  } = useSeason2027Data();

  return (
    <main className="w-full max-w-5xl mx-auto px-6 py-8 sm:py-12">
      <header className="mb-8">
        <SeasonLogo2027 />
        <h1 className="sr-only">Karwińska Olimpiada — Sezon 2027</h1>
      </header>

      <section id="konkurencje" aria-label="Konkurencje sezonu 2027">
        <GamePreviewCarousel
          games={enrichedGames}
          activeIndex={activeGameIndex}
          players={players}
          onSelect={setActiveGameIndex}
        />
      </section>

      <SeasonStandingsTable
        loading={loading}
        standings={standings}
        games={enrichedGames}
        players={players}
        currentUserId={currentUserId}
        activeGameIndex={activeGameIndex}
        onSelectGame={setActiveGameIndex}
      />

      <SeasonScheduleList
        events={events}
        games={enrichedGames}
        onSelectGame={setActiveGameIndex}
      />
    </main>
  );
}
