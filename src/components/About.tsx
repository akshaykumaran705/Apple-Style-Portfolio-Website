import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import profileImage from '../guidelines/Akshay.jpg';
import { Section, Container } from './primitives/Section';
import { SectionHeading } from './primitives/SectionHeading';
import { Reveal } from './primitives/Reveal';
import { VIEWPORT, revealVariants, staggerVariants, transition } from '../lib/motion';
import { ABOUT_PARAGRAPHS, CAPABILITIES, FACTS, PROFILE } from '../content/profile';

export function About() {
  const imageRef = useRef<HTMLDivElement>(null);

  // A slow counter-scroll on the portrait: it drifts up more slowly than the
  // column beside it, which separates the two planes without any 3D.
  const { scrollYProgress } = useScroll({
    target: imageRef,
    offset: ['start end', 'end start'],
  });
  const imageY = useTransform(scrollYProgress, [0, 1], ['-6%', '6%']);
  const imageScale = useTransform(scrollYProgress, [0, 0.5, 1], [1.06, 1, 1.06]);

  return (
    <Section id="about" tone="surface">
      <Container size="wide">
        <div className="grid grid-cols-1 items-start gap-14 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-20">
          {/* Portrait */}
          <Reveal className="lg:sticky lg:top-28">
            <div ref={imageRef} className="relative">
              <div
                aria-hidden
                className="absolute -inset-6 -z-10 rounded-[3rem] opacity-70 blur-3xl"
                style={{
                  background:
                    'radial-gradient(60% 60% at 30% 25%, var(--accent-soft), transparent 70%), radial-gradient(55% 55% at 75% 80%, var(--graphite-soft), transparent 70%)',
                }}
              />
              <div className="relative overflow-hidden rounded-[2rem] border border-line bg-elevated shadow-hover">
                <motion.img
                  src={profileImage}
                  alt={PROFILE.name}
                  loading="lazy"
                  decoding="async"
                  style={{ y: imageY, scale: imageScale }}
                  className="aspect-[4/5] w-full object-cover object-center"
                />
                {/* Hairline inner edge, so the photo never bleeds into the frame. */}
                <div
                  aria-hidden
                  className="pointer-events-none absolute inset-0 rounded-[2rem] ring-1 ring-inset ring-black/5 dark:ring-white/10"
                />
              </div>

              {/* Three across on anything with room, stacked on a phone —
                  a two-column grid would leave the third cell orphaned. */}
              <div className="mt-5 grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-3">
                {FACTS.map((fact) => (
                  <div key={fact.label} className="bg-elevated px-4 py-4">
                    <p className="tracking-headline text-2xl font-semibold text-ink">
                      {fact.value}
                    </p>
                    <p className="mt-1 text-xs leading-snug text-ink-3">{fact.label}</p>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>

          {/* Copy */}
          <div>
            <SectionHeading
              eyebrow="About"
              title={
                <>
                  Engineering that
                  <br />
                  earns its complexity.
                </>
              }
              className="mb-10"
            />

            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={VIEWPORT}
              variants={staggerVariants(0.1)}
              className="space-y-6"
            >
              {ABOUT_PARAGRAPHS.map((paragraph) => (
                <motion.p
                  key={paragraph}
                  variants={revealVariants}
                  transition={transition}
                  className="text-lg leading-relaxed text-ink-2 sm:text-xl"
                >
                  {paragraph}
                </motion.p>
              ))}
            </motion.div>

            <Reveal delay={0.1} className="mt-12">
              <p className="mb-4 text-sm font-semibold uppercase tracking-[0.18em] text-ink-3">
                What I work on
              </p>
              <motion.ul
                initial="hidden"
                whileInView="visible"
                viewport={VIEWPORT}
                variants={staggerVariants(0.05)}
                className="flex flex-wrap gap-2.5"
              >
                {CAPABILITIES.map((item) => (
                  <motion.li
                    key={item}
                    variants={revealVariants}
                    transition={{ duration: 0.5 }}
                    className="rounded-full border border-line bg-elevated px-4 py-2 text-sm text-ink-2 transition-all duration-300 hover:border-accent hover:text-ink"
                  >
                    {item}
                  </motion.li>
                ))}
              </motion.ul>
            </Reveal>
          </div>
        </div>
      </Container>
    </Section>
  );
}
