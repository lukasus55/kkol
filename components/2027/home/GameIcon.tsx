import type { GameIconKey } from '@/lib/2027/seasonData';

interface GameIconProps {
  slug: string;
  className?: string;
}

export function GameIcon({ slug, className = 'w-5 h-5' }: GameIconProps) {
  switch (slug as GameIconKey) {
    case 'szachy':
      return (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 24 24"
          fill="currentColor"
          className={className}
          aria-hidden="true"
        >
          <path
            fillRule="evenodd"
            d="M10.4 2.7c.2-.5.8-.5 1.1-.1l1.3 1.8c3.4.5 6 3.4 6 7.4 0 2.6-.5 4.7-1 6.2H6c.2-2.4 1.2-3.6 2-4.6.8-.9 1.6-1.7 2.6-2.2l-3.8 1.2c-1.3.3-2.3-.5-2.3-1.7 0-.6.3-1.2.7-1.6l4.2-4 1-2.4ZM9.8 7a.9.9 0 1 0 0 1.8.9.9 0 1 0 0-1.8Z"
          />
          <path d="M4.8 19.2h14.4a.8.8 0 0 1 .8.8v1a.5.5 0 0 1-.5.5h-15a.5.5 0 0 1-.5-.5v-1a.8.8 0 0 1 .8-.8Z" />
        </svg>
      );
    case 'worms-wmd':
      return (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 24 24"
          fill="currentColor"
          className={className}
          aria-hidden="true"
        >
          <path
            fillRule="evenodd"
            d="M15.8 3.2c2.5 0 4.2 1.7 4.2 4.1 0 2-1.1 3.3-2.9 3.7-1.1.3-1.8.8-2 1.9l-.7 3.2c-.7 3.1-3.1 4.7-6.3 4.7-2.6 0-4.6-1.3-4.6-3.2 0-1.4 1.1-2.4 2.5-2.4 1 0 1.6.5 2.2 1 .4.4.8.6 1.4.6 1 0 1.7-.6 2-1.8l.9-3.9c.7-3.2.5-7.9 3.3-7.9Zm1.4 2.8a1 1 0 1 0 0 2 1 1 0 1 0 0-2Zm-2.5.1a.9.9 0 1 0 0 1.8.9.9 0 1 0 0-1.8Z"
          />
        </svg>
      );
    case 'monopoly-f1':
      return (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 24 24"
          fill="currentColor"
          className={className}
          aria-hidden="true"
        >
          <path
            fillRule="evenodd"
            d="M12 2.2c.6 0 1 .4 1.1 1l.4 1.2h3.7a.6.6 0 0 1 .6.6v.4a.6.6 0 0 1-.6.6h-4v2.8c1.4.4 2.3 1.4 2.3 2.8v3.8c0 1.3-.7 2.2-1.9 2.8v1.7h3a.6.6 0 0 1 .6.6v.6a.6.6 0 0 1-.6.6H7.4a.6.6 0 0 1-.6-.6v-.6a.6.6 0 0 1 .6-.6h3v-1.7c-1.2-.6-1.9-1.5-1.9-2.8v-3.8c0-1.4.9-2.4 2.3-2.8V6h-4a.6.6 0 0 1-.6-.6V5a.6.6 0 0 1 .6-.6h3.7l.4-1.2c.1-.6.5-1 1.1-1Zm0 8.2a1.4 2 0 1 0 0 4 1.4 2 0 1 0 0-4Z"
          />
          <rect x="4.6" y="6.7" width="3.1" height="4.2" rx="1" />
          <rect x="16.3" y="6.7" width="3.1" height="4.2" rx="1" />
          <rect x="4.2" y="14.8" width="3.6" height="4.4" rx="1.1" />
          <rect x="16.2" y="14.8" width="3.6" height="4.4" rx="1.1" />
        </svg>
      );
    case 'skribbl-io':
      return (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 24 24"
          fill="currentColor"
          className={className}
          aria-hidden="true"
        >
          <path d="M16.9 2.4a1.4 1.4 0 0 1 2 0l1.5 1.5a1.4 1.4 0 0 1 0 2L19 7.3l-3.5-3.5 1.4-1.4Z" />
          <path d="M14.5 4.8 18 8.3l-7.4 7.4-4.2.7.7-4.2 7.4-7.4Z" />
          <path
            d="M3.4 20.4c1.3-2.2 3.5-2.2 5-.4 1.5 1.8 3.9 1.8 5.4 0 1.4-1.7 3.7-1.7 5.2-.1"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
          />
        </svg>
      );
    case 'kinect-adventures':
      return (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 24 24"
          fill="currentColor"
          className={className}
          aria-hidden="true"
        >
          <circle cx="12" cy="4.2" r="2" />
          <path
            d="M6.8 6.4 10 9h4l3.2-2.6M12 9v3.2m-3.6 3.5L12 12.2l3.6 3.5"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.3"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            fillRule="evenodd"
            d="M4.8 18.6h14.4a1.3 1.3 0 0 1 1.3 1.3v.6a1.3 1.3 0 0 1-1.3 1.3H4.8a1.3 1.3 0 0 1-1.3-1.3v-.6a1.3 1.3 0 0 1 1.3-1.3ZM8 19.5a.7.7 0 1 0 0 1.4.7.7 0 1 0 0-1.4Zm4 0a.7.7 0 1 0 0 1.4.7.7 0 1 0 0-1.4Zm4 0a.7.7 0 1 0 0 1.4.7.7 0 1 0 0-1.4Z"
          />
        </svg>
      );
    case 'uno':
      return (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 24 24"
          fill="currentColor"
          className={className}
          aria-hidden="true"
        >
          <path d="M2.6 6.8a1.5 1.5 0 0 1 1-1.8l5.3-1.4a.9.9 0 0 1 1.1 1.1L7 18.6a.9.9 0 0 1-1.7.1L2.6 6.8Z" />
          <g transform="rotate(12 14.6 12.6)">
            <path
              fillRule="evenodd"
              d="M11.2 5.6h6.8a1.5 1.5 0 0 1 1.5 1.5v11a1.5 1.5 0 0 1-1.5 1.5h-6.8a1.5 1.5 0 0 1-1.5-1.5v-11a1.5 1.5 0 0 1 1.5-1.5Zm5.51 2.25a3 5.2 24 0 1-4.22 9.5 3 5.2 24 0 1 4.22-9.5Z"
            />
          </g>
        </svg>
      );
    default:
      return null;
  }
}
