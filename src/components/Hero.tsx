import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { IconArrowDown, IconDownload, IconPin } from './icons';
import { GradientFieldLazy } from '../three/lazy';
import { SplitText } from './primitives/SplitText';
import { Button } from './primitives/Button';
import { Magnetic } from './primitives/Magnetic';
import { EASE_OUT_EXPO } from '../lib/motion';
import { PROFILE, SPECS } from '../content/profile';

export function Hero({ themeKey }: { themeKey: string }) {
  const ref = useRef<HTMLElement>(null);

  // Hand the hero off to the next section: the copy lifts and dissolves at a
  // different rate from the orb behind it, which is what creates the depth.
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start start', 'end start'],
  });
  const y = useTransform(scrollYProgress, [0, 1], ['0%', '-18%']);
  const opacity = useTransform(scrollYProgress, [0, 0.65], [1, 0]);
  const scale = useTransform(scrollYProgress, [0, 1], [1, 0.95]);

  return (
    <section
      id="top"
      ref={ref}
      className="relative flex min-h-[100svh] items-center justify-center overflow-hidden bg-canvas"
    >
      {/* Soft paper wash underneath the WebGL layer, so the section reads
          correctly for the few frames before the first shader frame lands. */}
      <div
        aria-hidden
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(70% 55% at 50% 44%, var(--accent-soft), transparent 72%)',
        }}
      />

      {/* The same domain-warped fluid wash that sits behind the contact
          section — one continuous visual language top and bottom, rather than
          a second, busier idea competing with the headline. */}
      <GradientFieldLazy themeKey={themeKey} intensity="strong" />

      {/* Light scrim: the fluid is already soft and full-bleed, so this only
          has to lift the very centre back toward the page colour to keep the
          headline and lede at full contrast. */}
      <div
        aria-hidden
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(48vmax 24vmax at 50% 48%, color-mix(in srgb, var(--canvas) 45%, transparent), transparent 78%)',
        }}
      />

      <motion.div
        style={{ y, opacity, scale }}
        className="relative z-10 mx-auto w-full max-w-5xl px-6 pb-20 pt-28 text-center sm:px-8"
      >
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: EASE_OUT_EXPO }}
          className="mb-7 inline-flex max-w-full items-center gap-2 whitespace-nowrap rounded-full border border-line bg-glass px-4 py-1.5 text-sm text-ink-2 backdrop-blur-xl"
        >
          <IconPin className="h-3.5 w-3.5 shrink-0 text-ink-3" />
          {PROFILE.location}
          {/* Both halves will not fit on a phone, and letting them wrap
              strands the separator dot on its own line. Below sm the badge
              carries the location alone. */}
          <span className="hidden items-center gap-2 sm:inline-flex">
            <span className="h-1 w-1 rounded-full bg-ink-3" />
            {PROFILE.role} at {PROFILE.employer}
          </span>
        </motion.p>

        <SplitText
          as="h1"
          text={PROFILE.shortName}
          delay={0.12}
          className="tracking-display text-[clamp(3rem,11vw,8.5rem)] font-semibold leading-[0.95] text-ink"
        />

        <motion.p
          initial={{ opacity: 0, y: 16, filter: 'blur(6px)' }}
          animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          transition={{ duration: 1, delay: 0.5, ease: EASE_OUT_EXPO }}
          className="mx-auto mt-7 max-w-2xl text-balance text-lg leading-relaxed text-ink-2 sm:text-xl md:text-2xl"
        >
          {PROFILE.lede}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.68, ease: EASE_OUT_EXPO }}
          className="mt-11 flex flex-col items-center justify-center gap-3 sm:flex-row sm:gap-4"
        >
          <Magnetic>
            <Button
              onClick={() =>
                document
                  .getElementById('work')
                  ?.scrollIntoView({ behavior: 'smooth', block: 'start' })
              }
            >
              View my work
              <IconArrowDown className="h-4 w-4" />
            </Button>
          </Magnetic>

          <Magnetic>
            <Button variant="secondary" href="/resume.pdf" download>
              <IconDownload className="h-4 w-4" />
              Download résumé
            </Button>
          </Magnetic>
        </motion.div>

        {/* Tech-spec strip, the way Apple closes a product hero. */}
        <motion.dl
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.86, ease: EASE_OUT_EXPO }}
          className="mx-auto mt-16 grid max-w-2xl grid-cols-1 gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-3"
        >
          {SPECS.map((spec) => (
            <div key={spec.label} className="bg-glass px-5 py-4 backdrop-blur-xl">
              <dt className="text-xs uppercase tracking-[0.14em] text-ink-3">
                {spec.label}
              </dt>
              <dd className="mt-1.5 text-[0.95rem] font-medium text-ink">
                {spec.value}
              </dd>
            </div>
          ))}
        </motion.dl>
      </motion.div>

      <motion.div
        style={{ opacity }}
        className="pointer-events-none absolute bottom-7 left-1/2 z-10 -translate-x-1/2"
        aria-hidden
      >
        <div className="flex h-9 w-5 items-start justify-center rounded-full border border-line-strong p-1">
          <span className="animate-scroll-hint h-1.5 w-1.5 rounded-full bg-ink-3" />
        </div>
      </motion.div>
    </section>
  );
}
