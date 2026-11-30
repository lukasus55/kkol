'use client';

import { useRef, useState } from 'react';
import {
  List,
  Maximize,
  Minimize,
  Pause,
  Play,
  RotateCcw,
  RotateCw,
  Volume2,
  VolumeX,
} from 'lucide-react';
import type { GameExplainerSection } from '@/lib/2027/games';
import { Button } from '@/components/ui/Button';
import { formatVideoTime, parseTimestampToSeconds } from './videoUtils';

interface VideoControlsBarProps {
  visible: boolean;
  isPlaying: boolean;
  isMuted: boolean;
  isFullscreen: boolean;
  chaptersExpanded: boolean;
  currentTime: number;
  duration: number;
  sections: GameExplainerSection[];
  onTogglePlay: () => void;
  onSeekDelta: (delta: number) => void;
  onSeekTo: (time: number) => void;
  onToggleMute: () => void;
  onToggleFullscreen: () => void;
  onToggleChapters: () => void;
}

export function VideoControlsBar({
  visible,
  isPlaying,
  isMuted,
  isFullscreen,
  chaptersExpanded,
  currentTime,
  duration,
  sections,
  onTogglePlay,
  onSeekDelta,
  onSeekTo,
  onToggleMute,
  onToggleFullscreen,
  onToggleChapters,
}: VideoControlsBarProps) {
  const trackRef = useRef<HTMLDivElement>(null);
  const [dragging, setDragging] = useState(false);

  const progress = duration > 0 ? Math.min(100, (currentTime / duration) * 100) : 0;

  const scrubFromClientX = (clientX: number) => {
    const track = trackRef.current;
    if (!track || duration <= 0) return;
    const rect = track.getBoundingClientRect();
    const ratio = Math.max(0, Math.min(1, (clientX - rect.left) / rect.width));
    onSeekTo(ratio * duration);
  };

  return (
    <div
      onClick={(e) => e.stopPropagation()}
      className={`absolute inset-x-0 bottom-0 z-30 bg-gradient-to-t from-black/85 via-black/50 to-transparent pt-8 pb-2.5 px-3 sm:px-4 transition-opacity duration-200 ${
        visible ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
      }`}
    >
      {/* Scrub Progress Bar */}
      <div
        ref={trackRef}
        role="slider"
        tabIndex={0}
        aria-label="Oś czasu wideo"
        aria-valuemin={0}
        aria-valuemax={Math.round(duration)}
        aria-valuenow={Math.round(currentTime)}
        onPointerDown={(e) => {
          e.currentTarget.setPointerCapture(e.pointerId);
          setDragging(true);
          scrubFromClientX(e.clientX);
        }}
        onPointerMove={(e) => {
          if (dragging) scrubFromClientX(e.clientX);
        }}
        onPointerUp={() => setDragging(false)}
        onKeyDown={(e) => {
          if (e.key === 'ArrowLeft') {
            e.preventDefault();
            onSeekDelta(-5);
          } else if (e.key === 'ArrowRight') {
            e.preventDefault();
            onSeekDelta(5);
          }
        }}
        className="group/bar relative h-5 flex items-center cursor-pointer touch-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-white rounded-sm"
      >
        <div className="relative w-full h-1 group-hover/bar:h-1.5 transition-all bg-white/30 rounded-full overflow-hidden">
          <div
            className="h-full bg-white rounded-full"
            style={{ width: `${progress}%` }}
          />
          {duration > 0 &&
            sections.map((s) => {
              const sec = parseTimestampToSeconds(s.timestamp);
              if (sec <= 0 || sec >= duration) return null;
              const pct = (sec / duration) * 100;
              return (
                <span
                  key={s.id}
                  aria-hidden="true"
                  className="absolute top-0 bottom-0 w-0.5 bg-black/70"
                  style={{ left: `${pct}%` }}
                />
              );
            })}
        </div>
        <span
          aria-hidden="true"
          className="absolute w-3 h-3 rounded-full bg-white -translate-x-1/2 opacity-0 group-hover/bar:opacity-100 transition-opacity pointer-events-none"
          style={{ left: `${progress}%` }}
        />
      </div>

      {/* Controls Row */}
      <div className="flex items-center justify-between gap-2 mt-0.5">
        <div className="flex items-center gap-1 sm:gap-1.5 flex-wrap">
          <Button
            type="button"
            variant="tertiary"
            onClick={onTogglePlay}
            aria-label={isPlaying ? 'Wstrzymaj (K)' : 'Odtwórz (K)'}
            className="!border-0 !bg-transparent hover:!bg-white/15 !text-white !px-2 !py-1.5 min-h-[36px] min-w-[36px]"
          >
            {isPlaying ? (
              <Pause className="w-4 h-4 sm:w-5 sm:h-5" aria-hidden="true" />
            ) : (
              <Play className="w-4 h-4 sm:w-5 sm:h-5" aria-hidden="true" />
            )}
          </Button>

          <Button
            type="button"
            variant="tertiary"
            onClick={() => onSeekDelta(-10)}
            aria-label="Cofnij o 10 sekund (J)"
            className="!border-0 !bg-transparent hover:!bg-white/15 !text-white !px-2 !py-1.5 min-h-[36px] gap-1 text-xs font-semibold tabular-nums"
          >
            <RotateCcw className="w-4 h-4" aria-hidden="true" />
            <span>10s</span>
          </Button>

          <Button
            type="button"
            variant="tertiary"
            onClick={() => onSeekDelta(10)}
            aria-label="Przewiń do przodu o 10 sekund (L)"
            className="!border-0 !bg-transparent hover:!bg-white/15 !text-white !px-2 !py-1.5 min-h-[36px] gap-1 text-xs font-semibold tabular-nums"
          >
            <span>10s</span>
            <RotateCw className="w-4 h-4" aria-hidden="true" />
          </Button>

          <Button
            type="button"
            variant="tertiary"
            onClick={onToggleMute}
            aria-label={isMuted ? 'Włącz dźwięk (M)' : 'Wycisz (M)'}
            className="!border-0 !bg-transparent hover:!bg-white/15 !text-white !px-2 !py-1.5 min-h-[36px] min-w-[36px]"
          >
            {isMuted ? (
              <VolumeX className="w-4 h-4 sm:w-5 sm:h-5" aria-hidden="true" />
            ) : (
              <Volume2 className="w-4 h-4 sm:w-5 sm:h-5" aria-hidden="true" />
            )}
          </Button>

          <span className="text-xs text-white/90 font-medium tabular-nums ml-1">
            {formatVideoTime(currentTime)} / {formatVideoTime(duration)}
          </span>
        </div>

        <div className="flex items-center gap-1">
          <Button
            type="button"
            variant="tertiary"
            onClick={onToggleChapters}
            aria-label={chaptersExpanded ? 'Ukryj rozdziały' : 'Pokaż rozdziały'}
            aria-expanded={chaptersExpanded}
            className="!border-0 !bg-transparent hover:!bg-white/15 !text-white !px-2 !py-1.5 min-h-[36px] md:hidden gap-1 text-xs font-medium"
          >
            <List className="w-4 h-4" aria-hidden="true" />
            <span>Rozdziały</span>
          </Button>

          <Button
            type="button"
            variant="tertiary"
            onClick={onToggleFullscreen}
            aria-label={isFullscreen ? 'Wyjdź z pełnego ekranu (F)' : 'Pełny ekran (F)'}
            className="!border-0 !bg-transparent hover:!bg-white/15 !text-white !px-2 !py-1.5 min-h-[36px] min-w-[36px]"
          >
            {isFullscreen ? (
              <Minimize className="w-4 h-4 sm:w-5 sm:h-5" aria-hidden="true" />
            ) : (
              <Maximize className="w-4 h-4 sm:w-5 sm:h-5" aria-hidden="true" />
            )}
          </Button>
        </div>
      </div>
    </div>
  );
}
