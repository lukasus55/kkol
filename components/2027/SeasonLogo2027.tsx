import Link from 'next/link';

interface SeasonLogo2027Props {
  compact?: boolean;
  href?: string;
}

function Logo27Mark({ className }: { className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 926.11 663.83"
      fill="currentColor"
      className={className}
      style={{ height: '0.82em', width: '1.144em' }}
      aria-hidden="true"
    >
      <polygon
        className="season-2027-digit-2 transition-transform duration-200 ease-out group-hover:-translate-y-4"
        points="475.27 663.84 56.61 663.84 56.61 603.5 125.45 524.58 148.69 471.95 238.66 368.81 259.31 321.44 231.97 290.1 166.44 365.26 143.8 365.26 97.88 417.91 0 389.84 0.61 330.56 79.85 161.8 103.22 108.22 147.18 83.03 147.18 32.31 175.37 0 245.69 80.63 290.42 80.97 360.54 108.46 406.81 161.95 429.45 213.88 475.27 292.6 475.01 374.04 408.52 526.45 475.27 577.53 475.27 663.84"
      />
      <polygon
        className="season-2027-digit-7 transition-transform duration-200 ease-out group-hover:translate-y-4"
        points="717.88 663.84 529.2 663.04 532.02 433.73 533.13 432.19 706.11 192.26 491.55 192.26 469.25 139.96 469.25 67.77 516.28 26.77 771.77 26.76 913.15 38.81 926.11 116.92 925.9 118.02 909.7 193.33 720.41 458.7 717.88 663.84"
      />
    </svg>
  );
}

export function SeasonLogo2027({ compact = false, href }: SeasonLogo2027Props) {
  const content = (
    <span className="group inline-flex flex-col items-start text-left select-none">
      <span
        className={`font-normal text-text-500 leading-none ${
          compact ? 'text-[11px] mb-1' : 'text-xs sm:text-sm mb-1.5 tracking-wide'
        }`}
      >
        Karwińska Olimpiada
      </span>
      <span
        className={`font-2027-display inline-flex items-baseline whitespace-nowrap font-bold tracking-tight text-text-900 leading-none ${
          compact
            ? 'text-lg gap-[0.12em]'
            : 'text-4xl sm:text-5xl gap-[0.06em]'
        }`}
      >
        <span>Sezon 20</span>
        <Logo27Mark className="inline-block shrink-0 self-center -translate-y-[0.04em]" />
        <span className="sr-only">27</span>
      </span>
    </span>
  );

  if (!href) return content;

  return (
    <Link
      href={href}
      className="inline-flex items-center rounded-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-zinc-900"
    >
      {content}
    </Link>
  );
}
