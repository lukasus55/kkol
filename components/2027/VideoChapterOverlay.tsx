'use client';

import type { GameExplainerSection } from '@/lib/2027/games';
import { Button } from '@/components/ui/Button';

interface VideoChapterOverlayProps {
  sections: GameExplainerSection[];
  activeIndex: number;
  expanded: boolean;
  onSelectSection: (section: GameExplainerSection) => void;
  onToggleMobileExpand: () => void;
}

export function VideoChapterOverlay({
  sections,
  activeIndex,
  expanded,
  onSelectSection,
  onToggleMobileExpand,
}: VideoChapterOverlayProps) {
  if (sections.length === 0) return null;

  const prevSection = activeIndex > 0 ? sections[activeIndex - 1] : null;
  const currentSection = sections[activeIndex] ?? sections[0];
  const nextSection = activeIndex < sections.length - 1 ? sections[activeIndex + 1] : null;

  if (!expanded) {
    return (
      <div
        onClick={(e) => e.stopPropagation()}
        className="absolute top-0 right-0 z-20 p-3 sm:p-4 max-w-[75%] sm:max-w-[52%] text-right pointer-events-auto"
      >
        <Button
          type="button"
          variant="tertiary"
          onClick={onToggleMobileExpand}
          aria-expanded={false}
          aria-label="Rozwiń listę rozdziałów wideo"
          className="!h-auto !p-1.5 !border-0 !bg-transparent hover:!bg-transparent flex flex-col items-end text-right gap-0.5 drop-shadow-[0_1px_4px_rgba(0,0,0,0.95)]"
        >
          {prevSection && (
            <span className="text-[11px] sm:text-xs font-normal text-white/65 truncate max-w-full">
              {prevSection.title}
            </span>
          )}
          <span className="text-xs sm:text-sm font-bold text-white tracking-tight truncate max-w-full">
            {currentSection.title}
          </span>
          {nextSection && (
            <span className="text-[11px] sm:text-xs font-normal text-white/65 truncate max-w-full">
              {nextSection.title}
            </span>
          )}
        </Button>
      </div>
    );
  }

  return (
    <div
      onClick={(e) => e.stopPropagation()}
      className="absolute inset-y-0 right-0 z-20 w-72 sm:w-96 bg-[linear-gradient(to_left,rgba(0,0,0,0.96)_0%,rgba(0,0,0,0.9)_72%,rgba(0,0,0,0)_100%)] pl-14 pr-4 sm:pr-5 py-4 flex flex-col justify-center overflow-y-auto"
    >
      <div className="flex flex-col items-end gap-1 text-right">
        {sections.map((section, idx) => {
          const isCurrent = idx === activeIndex;
          return (
            <Button
              key={section.id}
              type="button"
              variant="tertiary"
              onClick={() => onSelectSection(section)}
              aria-current={isCurrent ? 'true' : undefined}
              className={`!h-auto !w-full !justify-end !text-right !border-0 !bg-transparent hover:!bg-white/10 !px-2.5 !py-1.5 transition-colors ${
                isCurrent ? '!text-white font-bold' : '!text-white/75 hover:!text-white font-normal'
              }`}
            >
              <span className="flex items-baseline justify-end gap-2 min-w-0">
                <span className={`truncate ${isCurrent ? 'text-sm sm:text-base' : 'text-xs sm:text-sm'}`}>
                  {section.title}
                </span>
                <span
                  className={`text-[11px] tabular-nums shrink-0 ${
                    isCurrent ? 'text-white font-semibold' : 'text-white/55'
                  }`}
                >
                  {section.timestamp}
                </span>
              </span>
            </Button>
          );
        })}
      </div>
    </div>
  );
}
