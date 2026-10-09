import {
  useCallback, useEffect, useRef, useState, type ReactNode,
} from 'react';
import { cn } from '../../lib/cn';
import { Glyph } from '../icons';

/**
 * A horizontal snap gallery with paddle navigation and dot navigation —
 * the pattern apple.com builds its product highlights on.
 *
 * Three details carry most of the feel, and all three come from their CSS:
 *
 *  - The scroller is full-bleed but padded by the *gutter* of the content
 *    column, so card one lines up with the headline above it while later
 *    cards still run off the edge of the screen.
 *  - The paddles sit over a gradient scrim (`linear-gradient(0deg, bg, bg 58%,
 *    transparent)`) rather than on the cards themselves.
 *  - Paddles are 36px circles that disable at each end instead of wrapping.
 *
 * Native scrolling is never hijacked: the paddles and dots drive
 * `scrollTo`, so trackpads, touch, keyboard and screen readers all keep
 * working. The active index is derived from scroll position, not stored as
 * the source of truth.
 */

function PaddleArrow({ dir }: { dir: 'prev' | 'next' }) {
  return (
    <Glyph weight={1.6} className="h-4 w-4">
      {dir === 'prev' ? <path d="M14.5 5L7.5 12l7 7" /> : <path d="M9.5 5l7 7-7 7" />}
    </Glyph>
  );
}

interface Props<T> {
  items: readonly T[];
  renderItem: (item: T, index: number) => ReactNode;
  keyFor: (item: T, index: number) => string;
  /** Accessible name for the scrollable region. */
  label: string;
  className?: string;
}

export function ScrollGallery<T>({
  items, renderItem, keyFor, label, className,
}: Props<T>) {
  const trackRef = useRef<HTMLUListElement>(null);
  const [active, setActive] = useState(0);
  const [atStart, setAtStart] = useState(true);
  const [atEnd, setAtEnd] = useState(false);

  // Derive state from the scroller rather than tracking it separately, so a
  // flick, a paddle press and a keyboard scroll all stay in agreement.
  const sync = useCallback(() => {
    const el = trackRef.current;
    if (!el) return;

    setAtStart(el.scrollLeft <= 2);
    setAtEnd(el.scrollLeft >= el.scrollWidth - el.clientWidth - 2);

    const mid = el.scrollLeft + el.clientWidth / 2;
    let best = 0;
    let bestDist = Infinity;
    Array.from(el.children).forEach((child, i) => {
      const c = child as HTMLElement;
      const centre = c.offsetLeft + c.offsetWidth / 2;
      const d = Math.abs(centre - mid);
      if (d < bestDist) {
        bestDist = d;
        best = i;
      }
    });
    setActive(best);
  }, []);

  useEffect(() => {
    const el = trackRef.current;
    if (!el) return;
    sync();
    el.addEventListener('scroll', sync, { passive: true });
    const ro = new ResizeObserver(sync);
    ro.observe(el);
    return () => {
      el.removeEventListener('scroll', sync);
      ro.disconnect();
    };
  }, [sync]);

  const scrollToIndex = (i: number) => {
    const el = trackRef.current;
    if (!el) return;
    const child = el.children[Math.max(0, Math.min(items.length - 1, i))] as
      | HTMLElement
      | undefined;
    if (!child) return;
    // Align the card's left edge to the scroller's content box, which keeps
    // it under the text column instead of floating mid-gutter.
    el.scrollTo({
      left: child.offsetLeft - el.clientWidth * 0.5 + child.offsetWidth * 0.5,
      behavior: 'smooth',
    });
  };

  return (
    <div className={cn('relative', className)}>
      <ul
        ref={trackRef}
        tabIndex={0}
        role="group"
        aria-label={label}
        className={cn(
          'scrollbar-none gallery-gutter flex snap-x snap-mandatory gap-5',
          'overflow-x-auto overscroll-x-contain pb-2 sm:gap-6',
          'focus-visible:outline-none'
        )}
      >
        {items.map((item, i) => (
          <li
            key={keyFor(item, i)}
            className="w-[82vw] shrink-0 snap-center sm:w-[26rem] lg:w-[28rem]"
            aria-roledescription="slide"
            aria-label={`${i + 1} of ${items.length}`}
          >
            {renderItem(item, i)}
          </li>
        ))}
      </ul>

      {/* Controls. The scrim is the thing that makes paddles legible over
          arbitrary card content without boxing them in. */}
      <div className="gallery-gutter mt-7 flex items-center justify-between gap-6">
        <ol className="flex flex-wrap items-center gap-2" aria-label="Slide position">
          {items.map((item, i) => (
            <li key={keyFor(item, i)}>
              {/* The dot itself stays small; the button around it is a
                  full-height touch target, so neighbouring dots never
                  overlap each other's hit areas the way a blanket 44px
                  square would. */}
              <button
                type="button"
                onClick={() => scrollToIndex(i)}
                aria-label={`Go to slide ${i + 1}`}
                aria-current={i === active ? 'true' : undefined}
                className="grid h-11 place-items-center px-3"
              >
                <span
                  className={cn(
                    'block h-1.5 rounded-full transition-all duration-500',
                    'ease-[cubic-bezier(0.25,0.1,0.25,1)]',
                    i === active ? 'w-7 bg-ink' : 'w-1.5 bg-ink-3/45'
                  )}
                />
              </button>
            </li>
          ))}
        </ol>

        <div className="flex shrink-0 items-center gap-2.5">
          {(['prev', 'next'] as const).map((dir) => {
            const disabled = dir === 'prev' ? atStart : atEnd;
            return (
              <button
                key={dir}
                type="button"
                disabled={disabled}
                onClick={() => scrollToIndex(active + (dir === 'prev' ? -1 : 1))}
                aria-label={dir === 'prev' ? 'Previous project' : 'Next project'}
                className={cn(
                  'tap-safe grid h-9 w-9 place-items-center rounded-full border border-line',
                  'bg-elevated text-ink transition-all duration-300',
                  'ease-[cubic-bezier(0.25,0.1,0.25,1)]',
                  disabled
                    ? 'cursor-default opacity-30'
                    : 'hover:border-line-strong hover:bg-surface active:scale-95'
                )}
              >
                <PaddleArrow dir={dir} />
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
