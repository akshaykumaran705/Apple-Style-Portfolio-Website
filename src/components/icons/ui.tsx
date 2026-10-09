import { Glyph, type GlyphProps } from './Glyph';

/**
 * Interface glyphs, on the same grid and hairline as the content marks so the
 * whole page shares one drawn weight. GitHub and LinkedIn stay with their
 * official brand geometry (see Brand.tsx) — those are trademarks, not icons
 * to reinterpret.
 */

export function IconArrowDown(props: GlyphProps) {
  return (
    <Glyph {...props}>
      <path d="M12 4.6v14.8" />
      <path d="M6.2 13.6L12 19.4l5.8-5.8" />
    </Glyph>
  );
}

export function IconArrowUpRight(props: GlyphProps) {
  return (
    <Glyph {...props}>
      <path d="M7 17L17 7" />
      <path d="M8.6 7H17v8.4" />
    </Glyph>
  );
}

export function IconDownload(props: GlyphProps) {
  return (
    <Glyph {...props}>
      <path d="M12 3.8v11" />
      <path d="M7.4 10.2L12 14.8l4.6-4.6" />
      <path d="M4.4 17.2v1.4a1.6 1.6 0 0 0 1.6 1.6h12a1.6 1.6 0 0 0 1.6-1.6v-1.4" />
    </Glyph>
  );
}

export function IconMail(props: GlyphProps) {
  return (
    <Glyph {...props}>
      <rect x="2.9" y="5.2" width="18.2" height="13.6" rx="3" />
      <path d="M4.6 8.2l6.3 4.4a2 2 0 0 0 2.2 0l6.3-4.4" />
    </Glyph>
  );
}

export function IconPin(props: GlyphProps) {
  return (
    <Glyph {...props}>
      <path d="M12 21s6.6-6.1 6.6-11A6.6 6.6 0 0 0 5.4 10c0 4.9 6.6 11 6.6 11z" />
      <circle cx="12" cy="9.9" r="2.4" />
    </Glyph>
  );
}

export function IconMenu(props: GlyphProps) {
  return (
    <Glyph {...props}>
      <path d="M4 8.6h16" />
      <path d="M4 15.4h16" />
    </Glyph>
  );
}

export function IconClose(props: GlyphProps) {
  return (
    <Glyph {...props}>
      <path d="M6.4 6.4l11.2 11.2" />
      <path d="M17.6 6.4L6.4 17.6" />
    </Glyph>
  );
}

export function IconSun(props: GlyphProps) {
  return (
    <Glyph {...props}>
      <circle cx="12" cy="12" r="4.1" />
      <path d="M12 2.8v2.4M12 18.8v2.4M21.2 12h-2.4M5.2 12H2.8M18.5 5.5l-1.7 1.7M7.2 16.8l-1.7 1.7M18.5 18.5l-1.7-1.7M7.2 7.2L5.5 5.5" />
    </Glyph>
  );
}

export function IconMoon(props: GlyphProps) {
  return (
    <Glyph {...props}>
      <path d="M20.1 14.3A8.6 8.6 0 0 1 9.7 3.9a8.6 8.6 0 1 0 10.4 10.4z" />
    </Glyph>
  );
}

/** Drag affordance for the globe. */
export function IconDrag(props: GlyphProps) {
  return (
    <Glyph {...props}>
      <circle cx="12" cy="12" r="7.6" />
      <path d="M4.5 9.8a16 16 0 0 0 15 0" />
      <path d="M2.9 14.4l2.3-2.3 2.3 2.3" />
      <path d="M21.1 9.6l-2.3 2.3-2.3-2.3" />
    </Glyph>
  );
}
