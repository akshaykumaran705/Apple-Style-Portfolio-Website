import { Suspense, lazy } from 'react';
import { WhenNear } from '../components/primitives/WhenNear';
import { FieldFallback, GlobeFallback } from './fallbacks';

/**
 * Lazy entry points for the WebGL scenes.
 *
 * `three` is ~600 kB raw, which has no business blocking first paint on a
 * portfolio. Each scene is its own dynamic import, so Rollup emits one shared
 * three.js chunk that is fetched on demand: the hero's field as soon as the
 * page mounts, the globe and the footer field only as they approach.
 */

const TechGlobeImpl = lazy(() =>
  import('./TechGlobe').then((m) => ({ default: m.TechGlobe }))
);
const GradientFieldImpl = lazy(() =>
  import('./GradientField').then((m) => ({ default: m.GradientField }))
);

export function TechGlobeLazy({ themeKey }: { themeKey: string }) {
  return (
    <WhenNear className="absolute inset-0" placeholder={<GlobeFallback />}>
      <Suspense fallback={<GlobeFallback />}>
        <TechGlobeImpl themeKey={themeKey} />
      </Suspense>
    </WhenNear>
  );
}

export function GradientFieldLazy({
  themeKey,
  intensity,
}: {
  themeKey: string;
  intensity?: 'soft' | 'strong';
}) {
  return (
    <WhenNear className="absolute inset-0" placeholder={<FieldFallback />}>
      <Suspense fallback={<FieldFallback />}>
        <GradientFieldImpl themeKey={themeKey} intensity={intensity} />
      </Suspense>
    </WhenNear>
  );
}
