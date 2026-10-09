import type { ComponentType } from 'react';

/**
 * What every icon slot in the app accepts: the bespoke glyphs and the two
 * retained brand marks both satisfy this.
 */
export type IconComponent = ComponentType<{ className?: string }>;
