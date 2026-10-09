/**
 * Pure-CSS stand-ins for the WebGL scenes.
 *
 * These live in their own module, deliberately free of any `three` import, so
 * they can be rendered as the Suspense fallback while the WebGL chunk is
 * still downloading — and as the permanent backdrop when WebGL is
 * unavailable. Each uses the same palette variables as the shader it stands
 * in for, so the swap is not noticeable.
 */

export function GlobeFallback() {
  return (
    <div className="absolute inset-0 grid place-items-center">
      <div
        className="aspect-square w-[70%] rounded-full opacity-40 blur-2xl"
        style={{
          background:
            'radial-gradient(circle at 35% 30%, var(--accent), transparent 60%), radial-gradient(circle at 70% 70%, var(--graphite), transparent 60%)',
        }}
      />
    </div>
  );
}

export function FieldFallback() {
  return (
    <div
      className="absolute inset-0 opacity-50"
      style={{
        background:
          'radial-gradient(60% 50% at 25% 30%, var(--accent-soft), transparent 70%), radial-gradient(55% 45% at 75% 70%, var(--graphite-soft), transparent 70%)',
      }}
    />
  );
}
