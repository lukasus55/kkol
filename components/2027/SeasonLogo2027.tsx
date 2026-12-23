import Link from 'next/link';

interface SeasonLogo2027Props {
  compact?: boolean;
  href?: string;
}

export function SeasonLogo2027({ compact = false, href }: SeasonLogo2027Props) {
  const content = (
    <span
      className={`inline-flex items-center ${
        compact ? 'gap-2.5' : 'gap-3 sm:gap-3.5'
      }`}
    >
      <img
        src="/img/2027/Logo.svg"
        alt="Logo Sezonu 2027"
        className={compact ? 'h-7 w-auto shrink-0' : 'h-10 sm:h-12 w-auto shrink-0'}
      />
      <span className="flex flex-col justify-center text-left">
        <span
          className={`font-normal text-text-500 leading-none ${
            compact ? 'text-[11px]' : 'text-sm sm:text-sm'
          }`}
        >
          Karwińska Olimpiada
        </span>
        <span
          className={`font-bold tracking-tight text-text-900 leading-none ${
            compact ? 'text-base' : 'text-xl sm:text-2xl'
          }`}
        >
          Sezon 2027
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
