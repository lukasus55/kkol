'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { Play } from 'lucide-react';
import type { GameExplainerSection } from '@/lib/2027/games';
import { Button } from '@/components/ui/Button';
import { VideoChapterOverlay } from './VideoChapterOverlay';
import { VideoControlsBar } from './VideoControlsBar';
import { findSectionIndexAtTime, parseTimestampToSeconds } from './videoUtils';

interface ExplainerVideoStageProps {
  src?: string;
  sections: GameExplainerSection[];
}

export function ExplainerVideoStage({
  src = '/videos/video_placeholder.mp4',
  sections,
}: ExplainerVideoStageProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const [mobileChaptersOpen, setMobileChaptersOpen] = useState(false);
  const [touchControlsVisible, setTouchControlsVisible] = useState(true);
  const [manualIndex, setManualIndex] = useState<number | null>(null);

  const timeIndex = findSectionIndexAtTime(sections, currentTime);
  const activeIndex = manualIndex ?? timeIndex;
  const chaptersExpanded = isHovered || mobileChaptersOpen;
  const controlsVisible = !isPlaying || isHovered || touchControlsVisible || chaptersExpanded;

  const togglePlay = useCallback(() => {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused || video.ended) {
      video.play().catch(() => {});
    } else {
      video.pause();
    }
  }, []);

  const seekTo = useCallback((time: number) => {
    const video = videoRef.current;
    if (!video) return;
    const maxT = Number.isFinite(video.duration) && video.duration > 0 ? video.duration : time;
    const clamped = Math.max(0, Math.min(time, maxT));
    video.currentTime = clamped;
    setCurrentTime(clamped);
    setManualIndex(null);
  }, []);

  const seekDelta = useCallback(
    (delta: number) => {
      const video = videoRef.current;
      if (!video) return;
      seekTo(video.currentTime + delta);
    },
    [seekTo],
  );

  const handleSelectSection = useCallback(
    (section: GameExplainerSection) => {
      const video = videoRef.current;
      const idx = sections.findIndex((s) => s.id === section.id);
      const targetSec = parseTimestampToSeconds(section.timestamp);
      if (video) {
        const dur = Number.isFinite(video.duration) ? video.duration : 0;
        const clamped = dur > 0 ? Math.min(targetSec, Math.max(0, dur - 0.1)) : targetSec;
        video.currentTime = clamped;
        setCurrentTime(clamped);
        if (video.paused) video.play().catch(() => {});
      }
      setManualIndex(idx >= 0 ? idx : null);
      setMobileChaptersOpen(false);
    },
    [sections],
  );

  const toggleMute = useCallback(() => {
    const video = videoRef.current;
    if (!video) return;
    video.muted = !video.muted;
    setIsMuted(video.muted);
  }, []);

  const toggleFullscreen = useCallback(() => {
    const el = containerRef.current;
    if (!el) return;
    if (!document.fullscreenElement) {
      el.requestFullscreen?.().catch(() => {});
    } else {
      document.exitFullscreen?.().catch(() => {});
    }
  }, []);

  useEffect(() => {
    const onFsChange = () => setIsFullscreen(Boolean(document.fullscreenElement));
    document.addEventListener('fullscreenchange', onFsChange);
    return () => document.removeEventListener('fullscreenchange', onFsChange);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.ctrlKey || e.metaKey || e.altKey) return;
      const target = e.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.tagName === 'SELECT' ||
          target.isContentEditable)
      ) {
        return;
      }

      const key = e.key.toLowerCase();
      const container = containerRef.current;
      const focusInsidePlayer = Boolean(container && target && container.contains(target));

      if (key === 'f') {
        e.preventDefault();
        toggleFullscreen();
      } else if (key === 'm') {
        e.preventDefault();
        toggleMute();
      } else if (key === 'k') {
        e.preventDefault();
        togglePlay();
      } else if (key === 'j') {
        e.preventDefault();
        seekDelta(-10);
      } else if (key === 'l') {
        e.preventDefault();
        seekDelta(10);
      } else if (e.key === ' ') {
        const isButton = target?.tagName === 'BUTTON' || target?.tagName === 'A';
        if (!isButton && (focusInsidePlayer || target === document.body || isHovered)) {
          e.preventDefault();
          togglePlay();
        }
      } else if (e.key === 'ArrowLeft' && focusInsidePlayer && target?.getAttribute('role') !== 'slider') {
        e.preventDefault();
        seekDelta(-10);
      } else if (e.key === 'ArrowRight' && focusInsidePlayer && target?.getAttribute('role') !== 'slider') {
        e.preventDefault();
        seekDelta(10);
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isHovered, seekDelta, toggleFullscreen, toggleMute, togglePlay]);

  const handleSurfaceClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (mobileChaptersOpen) {
      setMobileChaptersOpen(false);
      return;
    }
    if ((e.nativeEvent as PointerEvent).pointerType === 'touch') {
      setTouchControlsVisible((v) => !v);
      return;
    }
    togglePlay();
  };

  return (
    <div
      ref={containerRef}
      tabIndex={0}
      role="region"
      aria-label="Odtwarzacz wideo explainer"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onClick={handleSurfaceClick}
      className="relative aspect-video w-full rounded-md bg-black text-white overflow-hidden select-none cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-900"
    >
      <video
        ref={videoRef}
        src={src}
        playsInline
        preload="metadata"
        onLoadedMetadata={(e) => setDuration(e.currentTarget.duration || 0)}
        onTimeUpdate={(e) => {
          setCurrentTime(e.currentTarget.currentTime);
          if (manualIndex !== null && e.currentTarget.currentTime < (duration || Infinity) - 0.5) {
            setManualIndex(null);
          }
        }}
        onPlay={() => setIsPlaying(true)}
        onPause={() => setIsPlaying(false)}
        onEnded={() => setIsPlaying(false)}
        className="w-full h-full object-contain bg-black"
      />

      {/* Top-right vignette for idle 3-line chapter readability */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 right-0 w-3/5 h-32 bg-[radial-gradient(ellipse_at_top_right,rgba(0,0,0,0.9)_0%,rgba(0,0,0,0.6)_55%,rgba(0,0,0,0)_85%)] z-10"
      />

      {!isPlaying && (
        <div className="pointer-events-none absolute inset-0 z-10 flex items-center justify-center">
          <Button
            type="button"
            variant="secondary"
            aria-label="Odtwórz wideo"
            onClick={(e) => {
              e.stopPropagation();
              togglePlay();
            }}
            className="pointer-events-auto !bg-black/75 hover:!bg-black !text-white !border-white/25 h-14 w-14 !p-0 rounded-md"
          >
            <Play className="w-6 h-6 translate-x-0.5" aria-hidden="true" />
          </Button>
        </div>
      )}

      <VideoChapterOverlay
        sections={sections}
        activeIndex={activeIndex}
        expanded={chaptersExpanded}
        onSelectSection={handleSelectSection}
        onToggleMobileExpand={() => setMobileChaptersOpen((v) => !v)}
      />

      <VideoControlsBar
        visible={controlsVisible}
        isPlaying={isPlaying}
        isMuted={isMuted}
        isFullscreen={isFullscreen}
        chaptersExpanded={chaptersExpanded}
        currentTime={currentTime}
        duration={duration}
        sections={sections}
        onTogglePlay={togglePlay}
        onSeekDelta={seekDelta}
        onSeekTo={seekTo}
        onToggleMute={toggleMute}
        onToggleFullscreen={toggleFullscreen}
        onToggleChapters={() => setMobileChaptersOpen((v) => !v)}
      />
    </div>
  );
}
