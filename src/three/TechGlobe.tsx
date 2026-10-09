import * as THREE from 'three';
import { ThreeCanvas, type ThreeSetup } from './ThreeCanvas';
import { GlobeFallback } from './fallbacks';

/**
 * Technologies laid out on a Fibonacci sphere and rendered as canvas-texture
 * sprites, so the labels stay crisp, always face the camera, and need no DOM
 * projection layer. Drag to spin; it keeps the momentum and settles back into
 * a slow idle rotation.
 */
const LABELS = [
  'Python', 'Go', 'TypeScript', 'FastAPI', 'Node.js', 'Next.js',
  'PostgreSQL', 'MongoDB', 'Redis', 'Docker', 'Kubernetes', 'CI/CD',
  'Prometheus', 'Grafana', 'OpenTelemetry', 'RPA', 'Power BI', 'Power Automate',
  'MCP', 'RAG', 'LangChain', 'XGBoost', 'Playwright', 'SQL',
];

const RADIUS = 1.62;

/** Scratch vector, reused every frame to keep the loop allocation-free. */
const _v = new THREE.Vector3();

/** Renders one label to a canvas at 2x so it survives a retina display. */
function labelTexture(text: string, color: string, dpr: number) {
  const pad = 18;
  const fontSize = 34;
  const canvas = document.createElement('canvas');
  const ctx = canvas.getContext('2d')!;
  const font = `500 ${fontSize}px -apple-system, "SF Pro Text", Inter, system-ui, sans-serif`;

  ctx.font = font;
  const w = Math.ceil(ctx.measureText(text).width) + pad * 2;
  const h = fontSize + pad * 2;

  canvas.width = Math.ceil(w * dpr);
  canvas.height = Math.ceil(h * dpr);
  ctx.scale(dpr, dpr);

  ctx.font = font;
  ctx.fillStyle = color;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(text, w / 2, h / 2);

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.minFilter = THREE.LinearFilter;
  texture.generateMipmaps = false;
  return { texture, aspect: w / h, height: h };
}

const POINTS_VERT = /* glsl */ `
uniform float uSize;       // point diameter in world units
uniform float uPointScale; // drawingBufferHeight / (2 * tan(fov / 2))
attribute float aScale;
varying float vDepth;
void main() {
  vec4 mv = modelViewMatrix * vec4(position, 1.0);
  gl_PointSize = uSize * aScale * uPointScale / -mv.z;
  vDepth = smoothstep(-2.4, 1.2, mv.z);
  gl_Position = projectionMatrix * mv;
}
`;

const POINTS_FRAG = /* glsl */ `
uniform vec3 uColorA;
uniform vec3 uColorB;
uniform float uOpacity;
uniform float uIsDark;
varying float vDepth;
void main() {
  float d = length(gl_PointCoord - 0.5);
  float mask = smoothstep(0.5, 0.1, d);
  vec3 col = mix(uColorA, uColorB, vDepth);

  /* On the light theme the points are drawn, not added, so they need to be
     darker than the accent to separate from white — and they can hold a
     harder edge, since nothing is blooming into the page. */
  col = mix(col * 0.72, col, uIsDark);
  mask = mix(smoothstep(0.5, 0.26, d), mask, uIsDark);

  gl_FragColor = vec4(col, mask * uOpacity * mix(0.22, 1.0, vDepth));
}
`;

const createGlobe: ThreeSetup = ({ width, height, isDark, reducedMotion, palette, renderer }) => {
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 100);
  camera.position.set(0, 0, 5.8);

  const globe = new THREE.Group();
  scene.add(globe);

  const _size = new THREE.Vector2();
  const syncPointScale = () => {
    renderer.getDrawingBufferSize(_size);
    return _size.y / (2 * Math.tan((camera.fov * Math.PI) / 360));
  };

  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const coarse = width < 720;

  // ---- point shell --------------------------------------------------------
  const count = coarse ? 900 : 1900;
  const pos = new Float32Array(count * 3);
  const scale = new Float32Array(count);
  const golden = Math.PI * (3 - Math.sqrt(5));

  for (let i = 0; i < count; i++) {
    const y = 1 - (i / (count - 1)) * 2;
    const r = Math.sqrt(Math.max(0, 1 - y * y));
    const theta = golden * i;
    pos[i * 3] = Math.cos(theta) * r * RADIUS;
    pos[i * 3 + 1] = y * RADIUS;
    pos[i * 3 + 2] = Math.sin(theta) * r * RADIUS;
    scale[i] = 0.5 + Math.random() * 0.9;
  }

  const shellGeo = new THREE.BufferGeometry();
  shellGeo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  shellGeo.setAttribute('aScale', new THREE.BufferAttribute(scale, 1));

  const shellUniforms = {
    uSize: { value: coarse ? 0.018 : 0.022 },
    uPointScale: { value: 1 },
    uColorA: { value: palette.c.clone() },
    uColorB: { value: palette.a.clone() },
    uOpacity: { value: isDark ? 0.95 : 0.9 },
    uIsDark: { value: isDark ? 1 : 0 },
  };
  const shell = new THREE.Points(
    shellGeo,
    new THREE.ShaderMaterial({
      vertexShader: POINTS_VERT,
      fragmentShader: POINTS_FRAG,
      uniforms: shellUniforms,
      transparent: true,
      // Additive only ever brightens, so it vanishes against the light
      // theme's white page. There, blend normally with the darker accent.
      blending: isDark ? THREE.AdditiveBlending : THREE.NormalBlending,
      depthWrite: false,
    })
  );
  shellUniforms.uPointScale.value = syncPointScale();
  globe.add(shell);

  // ---- three tilted great circles, for structure --------------------------
  const rings: THREE.Line[] = [];
  const ringGeo = new THREE.BufferGeometry().setFromPoints(
    Array.from({ length: 129 }, (_, i) => {
      const a = (i / 128) * Math.PI * 2;
      return new THREE.Vector3(Math.cos(a) * RADIUS, 0, Math.sin(a) * RADIUS);
    })
  );
  const ringTilts = [0, 0.62, -0.62];
  ringTilts.forEach((tilt, i) => {
    const line = new THREE.Line(
      ringGeo,
      new THREE.LineBasicMaterial({
        color: i === 0 ? palette.a : palette.c,
        transparent: true,
        opacity: isDark ? 0.38 : 0.3,
      })
    );
    line.rotation.x = tilt;
    line.rotation.z = tilt * 0.5;
    rings.push(line);
    globe.add(line);
  });

  // ---- labels -------------------------------------------------------------
  // Pure white on dark, pure ink on light. The page's near-white (#f5f5f7)
  // is correct for body copy but these sit on black at partial opacity, so
  // anything short of full white lands as grey.
  const labelColor = isDark ? '#ffffff' : '#1d1d1f';
  const sprites: THREE.Sprite[] = [];
  const textures: THREE.Texture[] = [];

  LABELS.forEach((text, i) => {
    const { texture, aspect } = labelTexture(text, labelColor, dpr);
    textures.push(texture);

    const material = new THREE.SpriteMaterial({
      map: texture,
      transparent: true,
      depthWrite: false,
      depthTest: false,
    });
    const sprite = new THREE.Sprite(material);

    const h = coarse ? 0.2 : 0.17;
    sprite.scale.set(h * aspect, h, 1);

    const y = 1 - (i / (LABELS.length - 1)) * 2;
    const r = Math.sqrt(Math.max(0, 1 - y * y));
    const theta = golden * i;
    sprite.position.set(
      Math.cos(theta) * r * RADIUS,
      y * RADIUS,
      Math.sin(theta) * r * RADIUS
    );

    sprites.push(sprite);
    globe.add(sprite);
  });

  // ---- drag to spin -------------------------------------------------------
  const canvas = renderer.domElement;
  canvas.style.pointerEvents = 'auto';
  canvas.style.cursor = 'grab';
  canvas.style.touchAction = 'pan-y'; // never trap the page scroll

  let dragging = false;
  let lastX = 0;
  let lastY = 0;
  let velX = reducedMotion ? 0 : 0.14;
  let velY = 0;
  let pitch = -0.12;

  const onDown = (e: PointerEvent) => {
    dragging = true;
    lastX = e.clientX;
    lastY = e.clientY;
    canvas.style.cursor = 'grabbing';
    canvas.setPointerCapture(e.pointerId);
  };

  const onMove = (e: PointerEvent) => {
    if (!dragging) return;
    const dx = e.clientX - lastX;
    const dy = e.clientY - lastY;
    lastX = e.clientX;
    lastY = e.clientY;
    velX = dx * 0.012;
    velY = dy * 0.008;
    globe.rotation.y += velX;
    pitch = THREE.MathUtils.clamp(pitch + velY, -0.75, 0.75);
  };

  const onUp = (e: PointerEvent) => {
    if (!dragging) return;
    dragging = false;
    canvas.style.cursor = 'grab';
    if (canvas.hasPointerCapture(e.pointerId)) canvas.releasePointerCapture(e.pointerId);
  };

  canvas.addEventListener('pointerdown', onDown);
  canvas.addEventListener('pointermove', onMove);
  canvas.addEventListener('pointerup', onUp);
  canvas.addEventListener('pointercancel', onUp);

  const IDLE_SPIN = reducedMotion ? 0 : 0.14;

  return {
    render({ delta, progress }) {
      if (!dragging) {
        // Bleed the throw velocity off, then ease back to the idle spin.
        velX += (IDLE_SPIN - velX) * (1 - Math.pow(0.12, delta));
        velY *= Math.pow(0.02, delta);
        globe.rotation.y += velX * delta * 6;
        pitch = THREE.MathUtils.clamp(pitch + velY * delta * 6, -0.75, 0.75);
      }
      globe.rotation.x = pitch;

      /* Labels on the far side read as noise, so they still fade with depth —
         but the fade now happens entirely behind the equator. Everything
         facing the viewer stays at full opacity, which is what keeps the
         words white instead of letting a side-facing label sit at ~0.7 and
         render as grey. */
      for (const sprite of sprites) {
        const z = sprite.getWorldPosition(_v).z;
        const t = THREE.MathUtils.smoothstep(z, -RADIUS * 0.9, -RADIUS * 0.1);
        const mat = sprite.material as THREE.SpriteMaterial;
        mat.opacity = 0.07 + t * 0.93;
      }

      // Drift in slightly as the section arrives.
      camera.position.z = 5.8 + (1 - THREE.MathUtils.clamp(progress * 2.2, 0, 1)) * 0.5;

      renderer.render(scene, camera);
    },

    resize(w, h) {
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      shellUniforms.uPointScale.value = syncPointScale();
    },

    dispose() {
      canvas.removeEventListener('pointerdown', onDown);
      canvas.removeEventListener('pointermove', onMove);
      canvas.removeEventListener('pointerup', onUp);
      canvas.removeEventListener('pointercancel', onUp);
      textures.forEach((t) => t.dispose());
      sprites.forEach((s) => (s.material as THREE.Material).dispose());
      rings.forEach((r) => (r.material as THREE.Material).dispose());
      ringGeo.dispose();
      shellGeo.dispose();
      (shell.material as THREE.Material).dispose();
    },
  };
};

export function TechGlobe({ themeKey }: { themeKey: string }) {
  return (
    <ThreeCanvas
      setup={createGlobe}
      resetKey={themeKey}
      className="absolute inset-0"
      fallback={<GlobeFallback />}
      aria-hidden={false}
    />
  );
}
