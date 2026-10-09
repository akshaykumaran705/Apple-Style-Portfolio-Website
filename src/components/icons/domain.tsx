import { Glyph, Node, type GlyphProps } from './Glyph';

/** Skill-category and section marks, drawn on the same grid as the project set. */

/** Languages — syntax. */
export function MarkSyntax(props: GlyphProps) {
  return (
    <Glyph {...props}>
      <path d="M8.6 7.8L4.2 12l4.4 4.2" />
      <path d="M15.4 7.8L19.8 12l-4.4 4.2" />
      <path d="M13.4 5.6l-2.8 12.8" />
    </Glyph>
  );
}

/** Frameworks — composed layers. */
export function MarkLayers(props: GlyphProps) {
  return (
    <Glyph {...props}>
      <path d="M12 3.4L20.6 8 12 12.6 3.4 8z" />
      <path d="M3.4 12.4L12 17l8.6-4.6" />
      <path d="M3.4 16.6L12 21.2l8.6-4.6" />
    </Glyph>
  );
}

/** Cloud & DevOps — a delivery loop. */
export function MarkPipeline(props: GlyphProps) {
  return (
    <Glyph {...props}>
      <path d="M20 12a8 8 0 0 1-8 8 8 8 0 0 1-6.9-4" />
      <path d="M4 12a8 8 0 0 1 8-8 8 8 0 0 1 6.9 4" />
      <path d="M18.4 3.6v4.6h-4.6" />
      <path d="M5.6 20.4v-4.6h4.6" />
    </Glyph>
  );
}

/** AI & ML — a layered network. */
export function MarkNetwork(props: GlyphProps) {
  return (
    <Glyph {...props}>
      <path d="M6.4 6.2L17.6 9.6M6.4 6.2l11.2 8.2" />
      <path d="M6.4 12L17.6 9.6M6.4 12l11.2 2.4" />
      <path d="M6.4 17.8L17.6 9.6M6.4 17.8l11.2-3.4" />
      <Node cx={6.4} cy={6.2} r={1.6} />
      <Node cx={6.4} cy={12} r={1.6} />
      <Node cx={6.4} cy={17.8} r={1.6} />
      <Node cx={17.6} cy={9.6} r={1.6} />
      <Node cx={17.6} cy={14.4} r={1.6} />
    </Glyph>
  );
}

/** Databases & Streaming — a store with throughput. */
export function MarkStore(props: GlyphProps) {
  return (
    <Glyph {...props}>
      <ellipse cx="12" cy="6.4" rx="7.2" ry="2.9" />
      <path d="M4.8 6.4v11.2c0 1.6 3.22 2.9 7.2 2.9s7.2-1.3 7.2-2.9V6.4" />
      <path d="M4.8 12c0 1.6 3.22 2.9 7.2 2.9s7.2-1.3 7.2-2.9" />
    </Glyph>
  );
}

/** Work experience. */
export function MarkWork(props: GlyphProps) {
  return (
    <Glyph {...props}>
      <rect x="2.9" y="7.2" width="18.2" height="13" rx="2.8" />
      <path d="M8.9 7.2V5.8a2 2 0 0 1 2-2h2.2a2 2 0 0 1 2 2v1.4" />
      <path d="M2.9 12.6h18.2" />
      <path d="M10.6 12.6h2.8" />
    </Glyph>
  );
}

/** Education. */
export function MarkEducation(props: GlyphProps) {
  return (
    <Glyph {...props}>
      <path d="M12 4.1l9.3 4.5-9.3 4.5-9.3-4.5z" />
      <path d="M6.6 10.9v4.9c0 1.7 2.42 3.1 5.4 3.1s5.4-1.4 5.4-3.1v-4.9" />
      <path d="M21.3 8.6v5.1" />
    </Glyph>
  );
}
