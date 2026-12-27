'use client';

import { useEffect, useMemo, useState } from 'react';
import { SeasonLogo2027 } from '@/components/2027/SeasonLogo2027';
import { useSeason2027Data } from './useSeason2027Data';
import { GamePreviewCarousel } from './GamePreviewCarousel';
import { SeasonStandingsTable } from './SeasonStandingsTable';
import { SeasonScheduleList } from './SeasonScheduleList';

const ACTIVE_GAME_STORAGE_KEY = 'kkol-2027-active-game';

interface Season2027HomeClientProps {
  initialGameSlug?: string | null;
}

export function Season2027HomeClient({
  initialGameSlug = null,
}: Season2027HomeClientProps) {
  const {
    loading,
    standings,
    events,
    players,
    currentUserId,
    enrichedGames,
  } = useSeason2027Data();

  const [activeGameSlug, setActiveGameSlug] = useState<string | null>(
    initialGameSlug,
  );
  const [animateSlide, setAnimateSlide] = useState(false);

  useEffect(() => {
    if (initialGameSlug) {
      setActiveGameSlug(initialGameSlug);
      try {
        window.sessionStorage.setItem(ACTIVE_GAME_STORAGE_KEY, initialGameSlug);
      } catch {
        // Ignore storage errors
      }
      return;
    }

    try {
      const fromStorage = window.sessionStorage.getItem(ACTIVE_GAME_STORAGE_KEY);
      if (fromStorage) {
        setActiveGameSlug(fromStorage);
      }
    } catch {
      // Ignore storage errors
    }
  }, [initialGameSlug]);

  useEffect(() => {
    if (loading) return;
    const raf = window.requestAnimationFrame(() => {
      setAnimateSlide(true);
    });
    return () => window.cancelAnimationFrame(raf);
  }, [loading]);

  const activeGameIndex = useMemo(() => {
    if (!activeGameSlug) return 0;
    const found = enrichedGames.findIndex((g) => g.game.slug === activeGameSlug);
    return found === -1 ? 0 : found;
  }, [activeGameSlug, enrichedGames]);

  const handleSelectGame = (index: number) => {
    const selected = enrichedGames[index];
    if (!selected) return;
    setActiveGameSlug(selected.game.slug);
    try {
      window.sessionStorage.setItem(ACTIVE_GAME_STORAGE_KEY, selected.game.slug);
    } catch {
      // Ignore storage errors
    }
  };

  return (
    <main className="w-full max-w-5xl mx-auto px-6 py-8 sm:py-12">
      <header className="mb-6 h-9 sm:h-12 flex items-center">
        <SeasonLogo2027 />
        <h1 className="sr-only">Sezon 2027</h1>
      </header>

      <section id="konkurencje" aria-label="Konkurencje sezonu 2027">
        <GamePreviewCarousel
          games={enrichedGames}
          activeIndex={activeGameIndex}
          players={players}
          onSelect={handleSelectGame}
          animateSlide={animateSlide}
        />
      </section>

      <SeasonStandingsTable
        loading={loading}
        standings={standings}
        games={enrichedGames}
        players={players}
        currentUserId={currentUserId}
        activeGameIndex={activeGameIndex}
        onSelectGame={handleSelectGame}
      />

      <SeasonScheduleList
        events={events}
        games={enrichedGames}
        onSelectGame={handleSelectGame}
      />
    </main>
  );
}
