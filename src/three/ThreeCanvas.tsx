import { useEffect, useRef, useState, type ReactNode } from 'react';
import * as THREE from 'three';
import { useReducedMotion } from '../lib/useReducedMotion';
import { cn } from '../lib/cn';

export interface Frame {
  /** Seconds since the scene started. */
  time: number;
  /** Seconds since the previous frame, clamped so tab-switches can't jump. */
  delta: number;
  /** 0 when the container's top hits the viewport bottom, 1 when its bottom hits the top. */
  progress: number;
  /** Viewport-normalised pointer, -1..1. Stays at 0,0 on touch devices. */
  pointer: { x: number; y: number };
  width: number;
  height: number;
}

export interface ThreeContext {
  renderer: THREE.WebGLRenderer;
  width: number;
  height: number;
  isDark: boolean;
  reducedMotion: boolean;
  /** Theme accent colours, read live from the CSS custom properties. */
  palette: { a: THREE.Color; b: THREE.Color; c: THREE.Color };
}

export interface ThreeInstance {
  render: (frame: Frame) => void;
  resize?: (width: number, height: number) => void;
  dispose?: () => void;
}

export type ThreeSetup = (ctx: ThreeContext) => ThreeInstance;

function readPalette(): ThreeContext['palette'] {
  const s = getComputedStyle(document.documentElement);
  const pick = (name: string, fallback: string) => {
    const v = s.getPropertyValue(name).trim();
    try {
      return new THREE.Color(v || fallback);
    } catch {
      return new THREE.Color(fallback);
    }
  };
  return {
    a: pick('--scene-a', '#0071e3'),
    b: pick('--scene-b', '#0066cc'),
    c: pick('--scene-c', '#c7c7cf'),
  };
}

function supportsWebGL() {
  try {
    const canvas = document.createElement('canvas');
    return !!(
      window.WebGLRenderingContext &&
      (canvas.getContext('webgl2') || canvas.getContext('webgl'))
    );
  } catch {
    return false;
  }
}

interface Props {
  setup: ThreeSetup;
  className?: string;
  /** Re-create the scene when any of these change (e.g. the theme). */
  resetKey?: string | number;
  /** Shown instead of the canvas when WebGL is unavailable or motion is reduced. */
  fallback?: ReactNode;
  /** Render a static single frame instead of animating. Used for reduced motion. */
  staticFrame?: boolean;
  /** Upper bound on device pixel ratio. 2 is plenty; 3 costs 2.2x the fill rate. */
  maxDpr?: number;
  'aria-hidden'?: boolean;
}

/**
 * Mounts a Three.js scene that only runs while it is actually on screen.
 *
 * The render loop is driven by an IntersectionObserver plus the Page
 * Visibility API, so scrolling past a scene or switching tabs costs nothing.
 * `setup` owns its own objects and returns a `dispose` for them; this
 * component owns the renderer, the canvas and the loop.
 */
export function ThreeCanvas({
  setup,
  className,
  resetKey,
  fallback,
  staticFrame = false,
  maxDpr = 2,
  'aria-hidden': ariaHidden = true,
}: Props) {
  const hostRef = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();
  const [failed, setFailed] = useState(false);

  // Kept in refs so the rAF loop never needs a React render to see new values.
  const pointer = useRef({ x: 0, y: 0 });
  const progress = useRef(0);
  const visible = useRef(false);

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;
    if (!supportsWebGL()) {
      setFailed(true);
      return;
    }

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        alpha: true,
        antialias: window.devicePixelRatio < 2,
        powerPreference: 'high-performance',
      });
    } catch {
      setFailed(true);
      return;
    }

    const dpr = Math.min(window.devicePixelRatio || 1, maxDpr);
    let width = host.clientWidth || 1;
    let height = host.clientHeight || 1;

    renderer.setPixelRatio(dpr);
    renderer.setSize(width, height, false);
    renderer.setClearColor(0x000000, 0);
    renderer.outputColorSpace = THREE.SRGBColorSpace;

    const canvas = renderer.domElement;
    canvas.style.position = 'absolute';
    canvas.style.inset = '0';
    canvas.style.width = '100%';
    canvas.style.height = '100%';
    canvas.style.display = 'block';
    host.appendChild(canvas);

    const isDark = document.documentElement.classList.contains('dark');
    let instance: ThreeInstance;
    try {
      instance = setup({
        renderer,
        width,
        height,
        isDark,
        reducedMotion,
        palette: readPalette(),
      });
    } catch (err) {
      console.error('[ThreeCanvas] scene setup failed', err);
      renderer.dispose();
      canvas.remove();
      setFailed(true);
      return;
    }

    // ---- scroll progress -------------------------------------------------
    const measure = () => {
      const rect = host.getBoundingClientRect();
      const total = window.innerHeight + rect.height;
      progress.current = total > 0 ? 1 - (rect.bottom / total) : 0;
    };
    measure();

    // ---- pointer ---------------------------------------------------------
    const fine = window.matchMedia('(pointer: fine)').matches;
    const onPointerMove = (e: PointerEvent) => {
      pointer.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      pointer.current.y = (e.clientY / window.innerHeight) * 2 - 1;
    };
    if (fine) window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('scroll', measure, { passive: true });

    // ---- loop ------------------------------------------------------------
    let raf = 0;
    let running = false;
    let last = performance.now();
    let elapsed = 0;

    const draw = (now: number) => {
      const delta = Math.min((now - last) / 1000, 1 / 20);
      last = now;
      elapsed += delta;
      instance.render({
        time: elapsed,
        delta,
        progress: progress.current,
        pointer: pointer.current,
        width,
        height,
      });
    };

    const tick = (now: number) => {
      draw(now);
      raf = requestAnimationFrame(tick);
    };

    const start = () => {
      if (running) return;
      running = true;
      last = performance.now();
      raf = requestAnimationFrame(tick);
    };

    const stop = () => {
      running = false;
      cancelAnimationFrame(raf);
    };

    // ---- resize ----------------------------------------------------------
    const resizeObserver = new ResizeObserver(() => {
      const w = host.clientWidth || 1;
      const h = host.clientHeight || 1;
      if (w === width && h === height) return;
      width = w;
      height = h;
      renderer.setSize(width, height, false);
      instance.resize?.(width, height);
      measure();
      if (!running) draw(performance.now()); // keep a paused scene correct
    });
    resizeObserver.observe(host);

    const sync = () => {
      const shouldRun = visible.current && !document.hidden && !staticFrame;
      if (shouldRun) start();
      else stop();
    };

    const intersection = new IntersectionObserver(
      ([entry]) => {
        visible.current = entry.isIntersecting;
        // A scene that is paused still needs one correct frame on screen.
        if (entry.isIntersecting && (staticFrame || document.hidden)) {
          draw(performance.now());
        }
        sync();
      },
      { rootMargin: '150px' }
    );
    intersection.observe(host);

    document.addEventListener('visibilitychange', sync);

    // First frame immediately, so nothing pops in on load.
    draw(performance.now());

    // ---- teardown --------------------------------------------------------
    return () => {
      stop();
      intersection.disconnect();
      resizeObserver.disconnect();
      document.removeEventListener('visibilitychange', sync);
      window.removeEventListener('scroll', measure);
      if (fine) window.removeEventListener('pointermove', onPointerMove);
      instance.dispose?.();
      renderer.dispose();
      renderer.forceContextLoss();
      canvas.remove();
    };
    // `setup` is a stable module-level factory per scene; resetKey drives rebuilds.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [resetKey, reducedMotion, staticFrame, maxDpr]);

  if (failed) {
    return <div className={cn(className)} aria-hidden={ariaHidden}>{fallback}</div>;
  }

  return (
    <div ref={hostRef} className={cn('gpu', className)} aria-hidden={ariaHidden}>
      {/* The fallback stays mounted underneath as the paint-time backdrop. */}
      {fallback}
    </div>
  );
}
