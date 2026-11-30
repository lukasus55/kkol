'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import type { Season2027Game } from '@/lib/2027/games';
import { ExplainerSectionBlock } from './ExplainerSectionBlock';
import { ExplainerVideoStage } from './ExplainerVideoStage';
import { SeasonLogo2027 } from './SeasonLogo2027';
import { SectionScrollspyNav } from './SectionScrollspyNav';

interface GameExplainerLayoutProps {
  game: Season2027Game;
}

export function GameExplainerLayout({ game }: GameExplainerLayoutProps) {
  const sections = game.sections ?? [];
  const [activeSectionId, setActiveSectionId] = useState<string>(
    sections[0]?.id ?? '',
  );

  return (
    <main className="w-full max-w-5xl mx-auto px-6 py-10 sm:py-14">
      <div className="flex items-center justify-between gap-4 mb-10">
        <Link
          href="/2027"
          className="inline-flex items-center gap-1.5 text-sm font-medium text-text-500 hover:text-text-900 transition-colors rounded-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-zinc-900"
        >
          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
          <span>Wszystkie gry</span>
        </Link>
        <SeasonLogo2027 compact />
      </div>

      <header className="mb-8">
        <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-text-900">
          {game.name}
        </h1>
      </header>

      <div className="mb-12">
        <ExplainerVideoStage sections={sections} />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-[220px_minmax(0,1fr)] gap-10 items-start">
        <aside className="lg:sticky lg:top-24">
          <SectionScrollspyNav
            sections={sections}
            activeSectionId={activeSectionId}
            onActiveChange={setActiveSectionId}
          />
        </aside>

        <div>
          {sections.map((section, index) => (
            <ExplainerSectionBlock
              key={section.id}
              section={section}
              isFirst={index === 0}
            />
          ))}
        </div>
      </div>
    </main>
  );
}
