import type { SVGProps } from 'react';

/**
 * Shared chassis for the bespoke icon set.
 *
 * Every mark is drawn on the same 24x24 grid with the same hairline stroke,
 * round caps and round joins, and carries no fill. Keeping the chassis in one
 * place is what makes a set look drawn rather than collected — the optical
 * weight is identical across all of them, so a row of icons reads as one
 * family instead of as clipart from three different sources.
 */
export interface GlyphProps extends Omit<SVGProps<SVGSVGElement>, 'children'> {
  /** Stroke width on the 24-unit grid. 1.25 is the set's default hairline. */
  weight?: number;
}

export function Glyph({
  weight = 1.25,
  children,
  ...rest
}: GlyphProps & { children: React.ReactNode }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={weight}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      {...rest}
    >
      {children}
    </svg>
  );
}

/** Solid node, used where a mark needs a terminal or a junction. */
export function Node({ cx, cy, r = 1.35 }: { cx: number; cy: number; r?: number }) {
  return <circle cx={cx} cy={cy} r={r} fill="currentColor" stroke="none" />;
}
