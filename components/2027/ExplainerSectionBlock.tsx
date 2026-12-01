import type { GameContentBlock, GameExplainerSection } from '@/lib/2027/games';

interface ExplainerSectionBlockProps {
  section: GameExplainerSection;
  isFirst: boolean;
  showTimestamp?: boolean;
}

function renderBlock(block: GameContentBlock, index: number) {
  if (block.type === 'subheading') {
    return (
      <h3
        key={index}
        className="mt-6 mb-2 text-base sm:text-lg font-semibold text-text-900"
      >
        {block.text}
      </h3>
    );
  }

  if (block.type === 'paragraph') {
    return (
      <p
        key={index}
        className="mt-3 text-sm sm:text-base text-text-700 leading-relaxed max-w-[65ch]"
      >
        {block.text}
      </p>
    );
  }

  if (block.type === 'callout') {
    return (
      <div
        key={index}
        className="mt-6 border-l-2 border-zinc-900 pl-4 py-0.5 max-w-[65ch]"
      >
        <h3 className="text-sm sm:text-base font-bold text-text-900">
          {block.title}
        </h3>
        <ul className="mt-2 flex flex-col gap-2 list-disc pl-4 text-sm sm:text-base text-text-700 leading-relaxed">
          {block.items.map((item, idx) => (
            <li key={idx}>
              {item.label && (
                <strong className="font-semibold text-text-900">
                  {item.label}:{' '}
                </strong>
              )}
              {item.text}
            </li>
          ))}
        </ul>
      </div>
    );
  }

  return (
    <ul
      key={index}
      className="mt-3 flex flex-col gap-2.5 list-disc pl-5 text-sm sm:text-base text-text-700 leading-relaxed max-w-[65ch]"
    >
      {block.items.map((item, idx) => (
        <li key={idx}>
          {item.label && (
            <strong className="font-semibold text-text-900">
              {item.label}:{' '}
            </strong>
          )}
          {item.text}
        </li>
      ))}
    </ul>
  );
}

export function ExplainerSectionBlock({
  section,
  isFirst,
  showTimestamp = false,
}: ExplainerSectionBlockProps) {
  return (
    <section
      id={section.id}
      tabIndex={-1}
      className={`scroll-mt-24 outline-none ${
        isFirst ? 'pb-10' : 'pt-10 pb-10 border-t border-bg-300'
      }`}
    >
      {showTimestamp && (
        <span className="text-xs font-normal text-text-500 tabular-nums">
          {section.timestamp}
        </span>
      )}

      <h2 className={`${showTimestamp ? 'mt-1' : ''} text-2xl sm:text-3xl font-bold tracking-tight text-text-900`}>
        {section.title}
      </h2>

      <div className="mt-2">
        {section.blocks.map((block, index) => renderBlock(block, index))}
      </div>

      {section.visuals && section.visuals.length > 0 && (
        <div
          className={`mt-8 grid gap-x-6 gap-y-8 ${
            section.visuals.length === 2
              ? 'grid-cols-1 sm:grid-cols-2 max-w-2xl'
              : 'grid-cols-2 sm:grid-cols-3'
          }`}
        >
          {section.visuals.map((visual) => (
            <figure
              key={visual.id}
              className={`flex flex-col gap-2.5 ${
                visual.wide ? 'col-span-2 sm:col-span-3' : ''
              }`}
            >
              <div
                className={`w-full rounded-md bg-bg-200 flex items-center justify-center p-4 ${
                  visual.wide ? 'h-44 sm:h-52' : 'aspect-[4/3]'
                }`}
              >
                <img
                  src={visual.src}
                  alt={visual.alt}
                  loading="lazy"
                  className="max-h-full max-w-full object-contain"
                />
              </div>
              <figcaption className="text-xs leading-relaxed">
                <span className="font-semibold text-text-900 block">
                  {visual.label}
                </span>
                <span className="text-text-500">{visual.caption}</span>
              </figcaption>
            </figure>
          ))}
        </div>
      )}
    </section>
  );
}
