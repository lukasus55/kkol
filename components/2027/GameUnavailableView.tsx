import { ChevronRight } from 'lucide-react';
import type { Season2027Game } from '@/lib/2027/games';
import { GameHeroResults } from './GameHeroResults';
import { SeasonLogo2027 } from './SeasonLogo2027';

interface GameUnavailableViewProps {
  game: Season2027Game;
}

export function GameUnavailableView({ game }: GameUnavailableViewProps) {
  return (
    <main className="w-full max-w-5xl mx-auto px-6 py-8 sm:py-12">
      <header className="mb-6 h-9 sm:h-12 flex items-center">
        <nav
          aria-label="Ścieżka nawigacji"
          className="flex flex-nowrap items-center gap-1.5 sm:gap-2.5 min-w-0 w-full"
        >
          <SeasonLogo2027 href={`/2027?game=${game.slug}`} muted compactOnMobile />
          <ChevronRight
            className="w-5 h-5 sm:w-7 sm:h-7 text-bg-400 shrink-0"
            aria-hidden="true"
          />
          <h1
            className="text-2xl sm:text-5xl font-bold tracking-tight text-text-900 leading-none truncate min-w-0"
            style={{ viewTransitionName: `season2027-title-${game.slug}` }}
          >
            {game.name}
          </h1>
        </nav>
      </header>

      {game.heroImage && (
        <div className="mb-10">
          <div
            className="relative w-full overflow-hidden rounded-sm bg-bg-200 h-60 sm:h-80 lg:h-[430px]"
            style={{ viewTransitionName: `season2027-hero-${game.slug}` }}
          >
            <img
              src={game.heroImage.src}
              alt={game.heroImage.alt}
              className="w-full h-full object-cover season-2027-hero-settle"
            />
            <GameHeroResults gameName={game.name} variant="overlay" />
          </div>
          <GameHeroResults gameName={game.name} variant="inline" />
        </div>
      )}

      <section className="season-2027-content-enter">
        <p className="text-lg font-medium text-text-700">
          Szczegóły tej gry są jeszcze niedostępne.
        </p>

        <p className="mt-2 text-sm sm:text-base text-text-500 max-w-lg leading-relaxed">
          Zasady dla konkurencji {game.name} pojawią się na późniejszym etapie prac nad sezonem.
        </p>
      </section>
    </main>
  );
}
