import { Season2027HomeClient } from '@/components/2027/home/Season2027HomeClient';

interface Season2027PageProps {
  searchParams: Promise<{ game?: string | string[] }>;
}

export default async function Season2027Page({
  searchParams,
}: Season2027PageProps) {
  const params = await searchParams;
  const rawGame = params?.game;
  const initialGameSlug = typeof rawGame === 'string' ? rawGame : null;

  return <Season2027HomeClient initialGameSlug={initialGameSlug} />;
}
