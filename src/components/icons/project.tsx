import { Glyph, Node, type GlyphProps } from './Glyph';

/**
 * Project marks.
 *
 * Each one draws the shape of the system rather than a picture of its subject
 * — a hub-and-spoke for an orchestrator, a capped ramp for autoscaling, a
 * guard for a safety engine. A brain, a bus and a shopping bag say what a
 * project is *about*; these say what it *is*, and they stay legible at 20px
 * because none carries more than a handful of strokes.
 *
 * The marks tagged "spare" are not currently used — they are kept as a ready
 * set in the same hand, for projects added later.
 */

/** FlowPilot — one hub routing work out to three endpoints. */
export function MarkOrchestrate(props: GlyphProps) {
  return (
    <Glyph {...props}>
      <circle cx="12" cy="12" r="3.1" />
      <path d="M4.6 12h4.3" />
      <path d="M14.5 10.4l3.6-3" />
      <path d="M14.5 13.6l3.6 3" />
      <Node cx={3.5} cy={12} />
      <Node cx={19.4} cy={6.5} />
      <Node cx={19.4} cy={17.5} />
    </Glyph>
  );
}

/** Spare: a routed path with waypoints. */
export function MarkRoute(props: GlyphProps) {
  return (
    <Glyph {...props}>
      <path d="M4.5 18.5l4.6-5.1 4.9 2.5 5.5-8.4" />
      <Node cx={4.5} cy={18.5} r={1.5} />
      <Node cx={14} cy={15.9} />
      <circle cx="19.5" cy="7.5" r="2.1" />
    </Glyph>
  );
}

/** Spare: a live sensor trace. */
export function MarkSignal(props: GlyphProps) {
  return (
    <Glyph {...props}>
      <path d="M2.5 12.5h3.6l2-5.6 3 11 2.4-7 1.6 3.3h3.4" />
      <Node cx={21} cy={14.2} r={1.2} />
    </Glyph>
  );
}

/** RetailSync — isolated tenants nested inside one shared boundary. */
export function MarkTenancy(props: GlyphProps) {
  return (
    <Glyph {...props}>
      <rect x="2.8" y="2.8" width="18.4" height="18.4" rx="5.2" />
      <rect x="7.4" y="7.4" width="9.2" height="9.2" rx="2.8" />
      <Node cx={12} cy={12} r={1.15} />
    </Glyph>
  );
}

/** Spare: a total broken into its parts. */
export function MarkBreakdown(props: GlyphProps) {
  return (
    <Glyph {...props}>
      <circle cx="12" cy="12" r="8.2" />
      <path d="M12 3.8V12l7.1 4.1" />
    </Glyph>
  );
}

/** Intelligent Autoscaling Control Plane — replicas rising into a hard cap. */
export function MarkScale(props: GlyphProps) {
  return (
    <Glyph {...props}>
      <path d="M3.4 20.6h17.2" />
      <path d="M6.9 20.6v-5.1" />
      <path d="M12 20.6v-8.3" />
      <path d="M17.1 20.6v-11" />
      <path d="M3.4 6.6h17.2" />
    </Glyph>
  );
}

/** Project Odyssey — model output passed through a deterministic guard. */
export function MarkSafeguard(props: GlyphProps) {
  return (
    <Glyph {...props}>
      <path d="M12 3.1l7.4 2.9v5.6c0 4.6-3.1 7.9-7.4 9.3-4.3-1.4-7.4-4.7-7.4-9.3V6z" />
      <path d="M8.9 12.1l2.3 2.3 4.1-4.6" />
    </Glyph>
  );
}

/** Spare: observations with a fitted line. */
export function MarkRegression(props: GlyphProps) {
  return (
    <Glyph {...props}>
      <path d="M3.6 3.6v16.8h16.8" />
      <path d="M6.6 17.4L19.4 6.9" />
      <Node cx={8.4} cy={16.6} r={1.15} />
      <Node cx={11.6} cy={14.4} r={1.15} />
      <Node cx={14.4} cy={11.2} r={1.15} />
      <Node cx={17.4} cy={9.4} r={1.15} />
    </Glyph>
  );
}
