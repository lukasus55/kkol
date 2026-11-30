import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getSeason2027Game, SEASON_2027_GAMES } from '@/lib/2027/games';
import { GameExplainerLayout } from '@/components/2027/GameExplainerLayout';
import { GameUnavailableView } from '@/components/2027/GameUnavailableView';

interface GamePageProps {
  params: Promise<{ game: string }>;
}

export async function generateStaticParams() {
  return SEASON_2027_GAMES.map((game) => ({
    game: game.slug,
  }));
}

export async function generateMetadata({
  params,
}: GamePageProps): Promise<Metadata> {
  const { game: slug } = await params;
  const game = getSeason2027Game(slug);

  if (!game) {
    return {
      title: 'Nie znaleziono gry',
    };
  }

  return {
    title: game.name,
    description: game.available
      ? `Zasady i explainer gry ${game.name} w sezonie 2027 Karwińskiej Olimpiady.`
      : `Szczegóły gry ${game.name} w sezonie 2027 są jeszcze niedostępne.`,
  };
}

export default async function Season2027GamePage({ params }: GamePageProps) {
  const { game: slug } = await params;
  const game = getSeason2027Game(slug);

  if (!game) {
    notFound();
  }

  if (!game.available) {
    return <GameUnavailableView game={game} />;
  }

  return <GameExplainerLayout game={game} />;
}
