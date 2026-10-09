import { useRef } from 'react';
import { motion, useScroll, useSpring } from 'motion/react';
import { MarkWork, MarkEducation } from './icons';
import { ROLES, DEGREES, LEDES, PUBLICATION, type Role, type Degree } from '../content/profile';
import type { IconComponent } from './icons/types';
import { Section, Container } from './primitives/Section';
import { SectionHeading } from './primitives/SectionHeading';
import { Reveal } from './primitives/Reveal';
import { VIEWPORT, revealVariants, staggerVariants, transition } from '../lib/motion';

/**
 * The rail that runs down the left of a timeline group. The accent line is
 * scaled by this group's own scroll progress, so it draws itself as you read
 * — the detail that makes the timeline feel like one continuous object rather
 * than a stack of cards.
 */
function Rail({ targetRef }: { targetRef: React.RefObject<HTMLDivElement | null> }) {
  const { scrollYProgress } = useScroll({
    target: targetRef,
    offset: ['start 72%', 'end 55%'],
  });
  const scaleY = useSpring(scrollYProgress, { stiffness: 140, damping: 32, mass: 0.3 });

  return (
    <div aria-hidden className="absolute bottom-0 left-[7px] top-2 w-px bg-line">
      <motion.div
        style={{ scaleY }}
        className="h-full w-full origin-top bg-gradient-to-b from-ink to-graphite"
      />
    </div>
  );
}

function RoleCard({ item }: { item: Role }) {
  return (
    <motion.li
      initial="hidden"
      whileInView="visible"
      viewport={VIEWPORT}
      variants={staggerVariants(0.06)}
      className="relative pb-10 pl-10 last:pb-0"
    >
      {/* Node. The ring picks up the page background so the rail appears to
          pass behind the dot rather than through it. */}
      <motion.span
        variants={revealVariants}
        transition={transition}
        className="absolute left-0 top-1.5 grid h-[15px] w-[15px] place-items-center rounded-full bg-canvas ring-4 ring-canvas"
      >
        <span className="h-[9px] w-[9px] rounded-full bg-ink" />
      </motion.span>

      <motion.div
        variants={revealVariants}
        transition={transition}
        className="group rounded-3xl border border-line bg-elevated p-6 transition-all duration-500 ease-[cubic-bezier(0.25,0.1,0.25,1)] hover:-translate-y-1 hover:border-line-strong hover:shadow-hover sm:p-8"
      >
        <div className="mb-5 flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6">
          <div>
            <h3 className="tracking-headline text-xl font-semibold text-ink sm:text-2xl">
              {item.role}
            </h3>
            <p className="mt-1 text-base font-medium text-ink">{item.company}</p>
          </div>
          <div className="shrink-0 text-left sm:text-right">
            <p className="font-mono text-xs uppercase tracking-wider text-ink-3">
              {item.period}
            </p>
            <p className="mt-1 text-xs text-ink-3">{item.location}</p>
          </div>
        </div>

        <ul className="space-y-3.5">
          {item.achievements.map((achievement, i) => (
            <li key={i} className="flex gap-3.5 text-[0.95rem] leading-relaxed text-ink-2">
              <span
                aria-hidden
                className="mt-[0.5em] h-1 w-1 shrink-0 rounded-full bg-ink-3 transition-colors duration-500 group-hover:bg-ink"
              />
              <span>{achievement}</span>
            </li>
          ))}
        </ul>
      </motion.div>
    </motion.li>
  );
}

function DegreeCard({ item }: { item: Degree }) {
  return (
    <motion.li
      initial="hidden"
      whileInView="visible"
      viewport={VIEWPORT}
      variants={staggerVariants(0.06)}
      className="relative pb-10 pl-10 last:pb-0"
    >
      <motion.span
        variants={revealVariants}
        transition={transition}
        className="absolute left-0 top-1.5 grid h-[15px] w-[15px] place-items-center rounded-full bg-canvas ring-4 ring-canvas"
      >
        <span className="h-[9px] w-[9px] rounded-full bg-graphite" />
      </motion.span>

      <motion.div
        variants={revealVariants}
        transition={transition}
        className="flex flex-col gap-1 rounded-3xl border border-line bg-elevated p-6 transition-all duration-500 ease-[cubic-bezier(0.25,0.1,0.25,1)] hover:-translate-y-1 hover:border-line-strong hover:shadow-hover sm:flex-row sm:items-baseline sm:justify-between sm:gap-6 sm:p-8"
      >
        <div>
          <h3 className="tracking-headline text-xl font-semibold text-ink sm:text-2xl">
            {item.degree}
          </h3>
          <p className="mt-1 text-base font-medium text-graphite">{item.institution}</p>
        </div>
        <p className="shrink-0 font-mono text-xs uppercase tracking-wider text-ink-3">
          {item.period}
        </p>
      </motion.div>
    </motion.li>
  );
}

function GroupHeader({
  icon: Icon,
  title,
  tone,
}: {
  icon: IconComponent;
  title: string;
  tone: 'accent' | 'graphite';
}) {
  return (
    <Reveal className="mb-10 flex items-center gap-3.5">
      <span
        className={`grid h-10 w-10 place-items-center rounded-xl ${
          tone === 'accent' ? 'bg-accent-soft text-ink' : 'bg-graphite-soft text-graphite'
        }`}
      >
        <Icon className="h-5 w-5" />
      </span>
      <h3 className="tracking-headline text-2xl font-semibold text-ink">{title}</h3>
    </Reveal>
  );
}

export function Experience() {
  const workRef = useRef<HTMLDivElement>(null);
  const eduRef = useRef<HTMLDivElement>(null);

  return (
    <Section id="experience" tone="canvas">
      <Container size="wide">
        {/* apple.com's `pin-center-left`: the heading column sticks while the
            content column scrolls past it, so the section keeps its subject
            on screen the whole way down instead of letting it scroll away.
            Collapses to a normal stacked flow below lg, where there is no
            spare width to pin into. */}
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-[minmax(0,0.78fr)_minmax(0,1.22fr)] lg:gap-16">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <SectionHeading
              eyebrow="Experience"
              title={
                <>
                  Where I&rsquo;ve
                  <br />
                  built things.
                </>
              }
              lede={LEDES.experience}
              className="mb-0"
            />
          </div>

          <div>
            <GroupHeader icon={MarkWork} title="Work" tone="accent" />
            <div ref={workRef} className="relative mb-20">
              <Rail targetRef={workRef} />
              <ul>
                {ROLES.map((item) => (
                  <RoleCard key={item.company} item={item} />
                ))}
              </ul>
            </div>

            <GroupHeader icon={MarkEducation} title="Education" tone="graphite" />
            <div ref={eduRef} className="relative">
              <Rail targetRef={eduRef} />
              <ul>
                {DEGREES.map((item) => (
                  <DegreeCard key={item.institution} item={item} />
                ))}
              </ul>
            </div>

            <Reveal className="mt-4 rounded-3xl border border-line bg-surface p-6 sm:p-7">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-ink-3">
                Publication
              </p>
              <p className="mt-2.5 text-[0.95rem] leading-relaxed text-ink">
                {PUBLICATION.title}
              </p>
            </Reveal>
          </div>
        </div>
      </Container>
    </Section>
  );
}
