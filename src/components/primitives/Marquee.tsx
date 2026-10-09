import { cn } from '../../lib/cn';

/**
 * Edge-faded infinite strip. The list is rendered twice and translated -50%,
 * which is what makes the wrap seamless; the duplicate is hidden from
 * assistive tech so the content is only announced once.
 */
export function Marquee({
  items,
  className,
  reverse,
}: {
  items: string[];
  className?: string;
  reverse?: boolean;
}) {
  return (
    <div className={cn('mask-fade-x relative overflow-hidden', className)}>
      <div
        // No gap on the track: translating -50% must land exactly one copy
        // along, and an inter-copy gap would leave half of it as a visible
        // jump on every loop. Each copy carries its own trailing gap instead.
        className={cn(
          'animate-marquee flex w-max',
          reverse && '[animation-direction:reverse]',
          'hover:[animation-play-state:paused]'
        )}
      >
        {[0, 1].map((copy) => (
          <ul
            key={copy}
            className="flex shrink-0 gap-3 pr-3"
            aria-hidden={copy === 1 || undefined}
          >
            {items.map((item) => (
              <li
                key={item}
                className="shrink-0 rounded-full border border-line bg-elevated px-4 py-2 text-sm text-ink-2"
              >
                {item}
              </li>
            ))}
          </ul>
        ))}
      </div>
    </div>
  );
}
