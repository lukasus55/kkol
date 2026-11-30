import Link from 'next/link';

interface SeasonLogo2027Props {
  compact?: boolean;
  href?: string;
}

export function SeasonLogo2027({ compact = false, href = '/2027' }: SeasonLogo2027Props) {
  const content = (
    <span className="inline-flex items-center gap-3.5 group">
      <img
        src="/img/2027/Logo.svg"
        alt="Logo Sezonu 2027"
        className={compact ? 'h-8 w-auto shrink-0' : 'h-12 sm:h-14 w-auto shrink-0'}
      />
      <span className="flex flex-col text-left leading-none">
        <span
          className={`uppercase tracking-[0.14em] text-text-500 font-semibold ${
            compact ? 'text-[10px]' : 'text-xs'
          }`}
        >
          Karwińska Olimpiada
        </span>
        <span
          className={`font-extrabold tracking-tight text-text-900 mt-0.5 ${
            compact ? 'text-lg' : 'text-2xl sm:text-3xl'
          }`}
        >
          SEZON 2027
        </span>
      </span>
    </span>
  );

  if (!href) return content;

  return (
    <Link
      href={href}
      className="inline-flex items-center rounded-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-zinc-900 transition-opacity hover:opacity-85"
    >
      {content}
    </Link>
  );
}
