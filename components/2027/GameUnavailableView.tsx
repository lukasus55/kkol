import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import type { Season2027Game } from '@/lib/2027/games';
import { LinkButton } from '@/components/ui/LinkButton';
import { SeasonLogo2027 } from './SeasonLogo2027';

interface GameUnavailableViewProps {
  game: Season2027Game;
}

export function GameUnavailableView({ game }: GameUnavailableViewProps) {
  return (
    <main className="w-full max-w-3xl mx-auto px-6 py-10 sm:py-16">
      <div className="flex items-center justify-between gap-4 mb-14">
        <Link
          href="/2027"
          className="inline-flex items-center gap-1.5 text-sm font-medium text-text-500 hover:text-text-900 transition-colors rounded-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-zinc-900"
        >
          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
          <span>Wszystkie gry</span>
        </Link>
        <SeasonLogo2027 compact />
      </div>

      <section>
        <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-text-900">
          {game.name}
        </h1>

        <p className="mt-5 text-lg font-medium text-text-700">
          Szczegóły tej gry są jeszcze niedostępne.
        </p>

        <p className="mt-2 text-sm sm:text-base text-text-500 max-w-lg leading-relaxed">
          Zasady oraz materiał wideo dla konkurencji {game.name} pojawią się na późniejszym etapie prac nad sezonem 2027.
        </p>

        <div className="mt-8 flex flex-wrap items-center gap-3">
          <LinkButton
            href="/2027/uno"
            variant="secondary"
            className="!bg-zinc-900 !text-white !border-zinc-900 hover:!bg-zinc-800 px-5 py-2.5 text-sm font-semibold"
          >
            Zobacz stronę UNO
          </LinkButton>
          <LinkButton
            href="/2027"
            variant="tertiary"
            className="px-5 py-2.5 text-sm font-medium"
          >
            Wróć do listy gier
          </LinkButton>
        </div>
      </section>
    </main>
  );
}
