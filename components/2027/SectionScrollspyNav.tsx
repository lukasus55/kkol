'use client';

import { useEffect, useRef, useState } from 'react';
import type { GameExplainerSection } from '@/lib/2027/games';

interface SectionScrollspyNavProps {
  sections: GameExplainerSection[];
  activeSectionId: string;
  onActiveChange: (sectionId: string) => void;
}

export function SectionScrollspyNav({
  sections,
  activeSectionId,
  onActiveChange,
}: SectionScrollspyNavProps) {
  const navRef = useRef<HTMLElement>(null);
  const jumpingTargetRef = useRef<string | null>(null);
  const clearTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const [isJumping, setIsJumping] = useState(false);

  const finishJump = () => {
    jumpingTargetRef.current = null;
    setIsJumping(false);
    if (clearTimerRef.current) {
      clearTimeout(clearTimerRef.current);
      clearTimerRef.current = null;
    }
  };

  useEffect(() => {
    const navEl = navRef.current;
    if (!navEl) return;

    const links = Array.from(navEl.querySelectorAll<HTMLAnchorElement>('a[href^="#"]'));
    const supportsScrollTargetGroup =
      typeof CSS !== 'undefined' && CSS.supports('scroll-target-group: auto');

    if (supportsScrollTargetGroup) {
      const syncAriaCurrent = () => {
        if (jumpingTargetRef.current) {
          finishJump();
          return;
        }
        const currentLink = navEl.querySelector<HTMLAnchorElement>('a:target-current');
        links.forEach((link) => {
          const isCurrent = link === currentLink;
          link.setAttribute('aria-current', isCurrent ? 'true' : 'false');
          if (isCurrent) {
            const targetId = link.getAttribute('href')?.slice(1);
            if (targetId) onActiveChange(targetId);
          }
        });
      };

      syncAriaCurrent();
      document.addEventListener('scrollend', syncAriaCurrent);
      return () => document.removeEventListener('scrollend', syncAriaCurrent);
    }

    const sectionEls = sections
      .map((s) => document.getElementById(s.id))
      .filter((el): el is HTMLElement => el !== null);

    if (sectionEls.length === 0) return;

    const onScrollEnd = () => {
      if (jumpingTargetRef.current) finishJump();
    };
    document.addEventListener('scrollend', onScrollEnd);

    const observer = new IntersectionObserver(
      (entries) => {
        if (jumpingTargetRef.current) return;
        for (const entry of entries) {
          if (entry.isIntersecting) {
            const id = entry.target.getAttribute('id');
            if (!id) continue;
            links.forEach((link) => {
              const isActive = link.getAttribute('href') === `#${id}`;
              link.classList.toggle('target-current', isActive);
              link.setAttribute('aria-current', isActive ? 'true' : 'false');
            });
            onActiveChange(id);
          }
        }
      },
      { rootMargin: '-35% 0px -55% 0px', threshold: 0 },
    );

    sectionEls.forEach((el) => observer.observe(el));
    return () => {
      observer.disconnect();
      document.removeEventListener('scrollend', onScrollEnd);
    };
  }, [sections, onActiveChange]);

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, sectionId: string) => {
    e.preventDefault();
    const target = document.getElementById(sectionId);
    if (!target) return;

    jumpingTargetRef.current = sectionId;
    setIsJumping(true);
    onActiveChange(sectionId);

    const navEl = navRef.current;
    if (navEl) {
      navEl.querySelectorAll<HTMLAnchorElement>('a[href^="#"]').forEach((link) => {
        const isTarget = link.getAttribute('href') === `#${sectionId}`;
        link.classList.toggle('target-current', isTarget);
        link.setAttribute('aria-current', isTarget ? 'true' : 'false');
      });
    }

    if (clearTimerRef.current) clearTimeout(clearTimerRef.current);
    clearTimerRef.current = setTimeout(finishJump, 900);

    target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    target.focus({ preventScroll: true });
    window.history.replaceState(null, '', `#${sectionId}`);
  };

  return (
    <nav
      ref={navRef}
      aria-label="Spis sekcji gry"
      data-jumping={isJumping ? 'true' : 'false'}
      className="season-2027-scrollspy flex flex-col gap-1"
    >
      <span className="text-xs font-semibold uppercase tracking-[0.14em] text-text-500 mb-2">
        Spis treści
      </span>
      {sections.map((section) => {
        const isCurrent = section.id === activeSectionId;
        return (
          <a
            key={section.id}
            href={`#${section.id}`}
            data-active={isCurrent ? 'true' : 'false'}
            onClick={(e) => handleLinkClick(e, section.id)}
            aria-current={isCurrent ? 'true' : 'false'}
            className={`group flex items-center gap-2.5 py-1.5 text-sm transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-900 ${
              isCurrent
                ? 'target-current text-text-900 font-semibold'
                : 'text-text-500 hover:text-text-900 font-normal'
            }`}
          >
            <span
              aria-hidden="true"
              className="scrollspy-indicator w-0.5 h-4 shrink-0 transition-opacity duration-150"
            />
            <span className="truncate">{section.title}</span>
          </a>
        );
      })}
    </nav>
  );
}
