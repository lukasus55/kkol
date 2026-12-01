import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { SEASON_2027_GAMES } from '@/lib/2027/games';
import { SeasonLogo2027 } from '@/components/2027/SeasonLogo2027';

export default function Season2027Page() {
  return (
    <main className="w-full max-w-3xl mx-auto px-6 py-10 sm:py-16">
      <header className="mb-10">
        <SeasonLogo2027 compact href="" />
        <h1 className="sr-only">Sezon 2027 - Lista konkurencji</h1>
        <p className="mt-5 text-sm sm:text-base text-text-700 leading-relaxed max-w-xl">
          Strona sezonu 2027 jest jeszcze w przygotowaniu, ale możesz już zapoznać się z zasadami wybranych konkurencji z poniższej listy.
        </p>
      </header>

      <section aria-labelledby="games-list-heading">
        <h2
          id="games-list-heading"
          className="text-sm font-normal text-text-500 mb-3"
        >
          Konkurencje
        </h2>

        <ul>
          {SEASON_2027_GAMES.map((game) => (
            <li key={game.slug}>
              <Link
                href={`/2027/${game.slug}`}
                className="group flex items-center justify-between gap-4 py-1 my-1 px-2 -mx-2 rounded-md transition-colors hover:bg-bg-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-900"
              >
                <span className="text-lg sm:text-lg font-semibold text-text-900 truncate min-w-0">
                  {game.name}
                </span>

                <div className="flex items-center gap-3 shrink-0">
                  <span
                    className={`text-xs ${
                      game.available
                        ? 'text-text-900 font-semibold'
                        : 'text-text-500 font-normal'
                    }`}
                  >
                    {game.available ? 'Dostępne' : 'Niedostępne'}
                  </span>
                  <ArrowRight
                    className="w-4 h-4 text-text-500 group-hover:text-text-900 group-hover:translate-x-0.5 transition-all"
                    aria-hidden="true"
                  />
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </main>
  );
}
