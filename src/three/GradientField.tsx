import * as THREE from 'three';
import { ThreeCanvas, type ThreeSetup } from './ThreeCanvas';
import { SIMPLEX_3D } from './glsl/noise';
import { useReducedMotion } from '../lib/useReducedMotion';
import { FieldFallback } from './fallbacks';

/**
 * A single full-bleed quad running domain-warped fbm between the two accent
 * colours. One draw call and no geometry, so it is effectively free to leave
 * running behind a section — it replaces the stack of blurred DOM orbs the
 * page used before, which were costing real paint time on every scroll.
 */
const FIELD_FRAG = /* glsl */ `
uniform float uTime;
uniform vec2 uResolution;
uniform vec3 uColorA;
uniform vec3 uColorB;
uniform float uIsDark;
uniform float uIntensity;
uniform float uProgress;

varying vec2 vUv;

${SIMPLEX_3D}

void main() {
  /* Correct for aspect so the blobs stay round on wide viewports. */
  vec2 uv = vUv;
  vec2 p = (uv - 0.5) * vec2(uResolution.x / uResolution.y, 1.0);

  float t = uTime * 0.045;

  /* Warp the sample point by another noise lookup. Two cheap octaves of this
     reads far more like flowing light than one high-octave field. */
  vec2 warp = vec2(
    fbm(vec3(p * 1.1, t)),
    fbm(vec3(p * 1.1 + 4.7, t))
  );
  float field = fbm(vec3(p * 1.35 + warp * 0.65, t * 1.4));
  field = field * 0.5 + 0.5;

  vec3 col = mix(uColorA, uColorB, smoothstep(0.25, 0.8, field));

  /* Vignette to the section background so there is never a visible edge. */
  float radial = 1.0 - smoothstep(0.1, 0.82, length(p * vec2(0.78, 1.0)));
  float mask = pow(field, 1.6) * radial;

  /* Lift slightly as the section scrolls into place. */
  mask *= uIntensity * mix(0.55, 1.0, clamp(uProgress * 1.8, 0.0, 1.0));

  /* Additive over a white page would blow out, so light mode multiplies the
     colour down into the paper instead. */
  float alpha = mask * mix(0.5, 1.0, uIsDark);
  gl_FragColor = vec4(col, alpha);
}
`;

const FIELD_VERT = /* glsl */ `
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = vec4(position.xy, 0.0, 1.0);
}
`;

function makeField(intensity: number): ThreeSetup {
  return ({ width, height, isDark, reducedMotion, palette, renderer }) => {
    const scene = new THREE.Scene();
    const camera = new THREE.Camera();

    const uniforms = {
      uTime: { value: 0 },
      uResolution: { value: new THREE.Vector2(width, height) },
      uColorA: { value: palette.a.clone() },
      uColorB: { value: palette.b.clone() },
      uIsDark: { value: isDark ? 1 : 0 },
      uIntensity: { value: intensity },
      uProgress: { value: 0 },
    };

    const geometry = new THREE.PlaneGeometry(2, 2);
    const material = new THREE.ShaderMaterial({
      vertexShader: FIELD_VERT,
      fragmentShader: FIELD_FRAG,
      uniforms,
      transparent: true,
      depthWrite: false,
    });
    scene.add(new THREE.Mesh(geometry, material));

    return {
      render({ time, progress }) {
        if (!reducedMotion) uniforms.uTime.value = time;
        uniforms.uProgress.value = progress;
        renderer.render(scene, camera);
      },
      resize(w, h) {
        uniforms.uResolution.value.set(w, h);
      },
      dispose() {
        geometry.dispose();
        material.dispose();
      },
    };
  };
}

const fieldSoft = makeField(0.55);
const fieldStrong = makeField(0.85);

export function GradientField({
  themeKey,
  intensity = 'soft',
  className = 'absolute inset-0',
}: {
  themeKey: string;
  intensity?: 'soft' | 'strong';
  className?: string;
}) {
  const reduced = useReducedMotion();
  return (
    <ThreeCanvas
      setup={intensity === 'strong' ? fieldStrong : fieldSoft}
      resetKey={themeKey}
      staticFrame={reduced}
      maxDpr={1.5}
      className={`pointer-events-none ${className}`}
      fallback={<FieldFallback />}
    />
  );
}
