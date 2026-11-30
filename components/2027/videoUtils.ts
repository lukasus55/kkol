import type { GameExplainerSection } from '@/lib/2027/games';

export function parseTimestampToSeconds(timestamp: string): number {
  const parts = timestamp.split(':').map((n) => Number.parseInt(n, 10));
  if (parts.length === 2 && !Number.isNaN(parts[0]) && !Number.isNaN(parts[1])) {
    return parts[0] * 60 + parts[1];
  }
  return 0;
}

export function formatVideoTime(seconds: number): string {
  if (!Number.isFinite(seconds) || seconds < 0) return '0:00';
  const total = Math.floor(seconds);
  const mins = Math.floor(total / 60);
  const secs = total % 60;
  return `${mins}:${String(secs).padStart(2, '0')}`;
}

export function findSectionIndexAtTime(
  sections: GameExplainerSection[],
  currentTime: number,
): number {
  if (sections.length === 0) return 0;
  let activeIdx = 0;
  for (let i = 0; i < sections.length; i++) {
    if (currentTime >= parseTimestampToSeconds(sections[i].timestamp) - 0.25) {
      activeIdx = i;
    }
  }
  return activeIdx;
}
