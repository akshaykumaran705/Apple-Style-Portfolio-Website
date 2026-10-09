import { useState } from 'react';
import { motion } from 'motion/react';
import {
  IconDrag, MarkLayers, MarkNetwork, MarkPipeline, MarkStore, MarkSyntax,
} from './icons';
import type { IconComponent } from './icons/types';
import { LEDES, SKILL_GROUPS } from '../content/profile';
import { Section, Container } from './primitives/Section';
import { SectionHeading } from './primitives/SectionHeading';
import { Reveal } from './primitives/Reveal';
import { Marquee } from './primitives/Marquee';
import { TechGlobeLazy } from '../three/lazy';
import { VIEWPORT, revealVariants, staggerVariants, transition } from '../lib/motion';
import { cn } from '../lib/cn';

/** Marks, paired to the groups in the content layer by id. */
const GROUP_ICONS: Record<string, IconComponent> = {
  languages: MarkSyntax,
  backend: MarkLayers,
  ai: MarkNetwork,
  data: MarkStore,
  devops: MarkPipeline,
};

const MARQUEE = SKILL_GROUPS.flatMap((c) => c.items);

export function Skills({ themeKey }: { themeKey: string }) {
  const [openId, setOpenId] = useState<string>(SKILL_GROUPS[0].id);

  return (
    <Section id="skills" tone="canvas">
      <Container size="wide">
        <SectionHeading
          eyebrow="Technical expertise"
          title="The toolkit."
          lede={LEDES.skills}
          align="center"
        />

        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-[1fr_1fr] lg:gap-16">
          {/* Globe */}
          <Reveal className="lg:sticky lg:top-28">
            <div className="relative">
              <div
                aria-hidden
                className="absolute inset-[8%] -z-10 rounded-full opacity-40 blur-3xl dark:opacity-70"
                style={{
                  background:
                    'radial-gradient(circle at 35% 30%, var(--accent-soft), transparent 65%), radial-gradient(circle at 70% 70%, var(--graphite-soft), transparent 65%)',
                }}
              />
              <div
                className="relative aspect-square w-full"
                role="img"
                aria-label="An interactive globe of the technologies listed alongside it. Drag to rotate."
              >
                <TechGlobeLazy themeKey={themeKey} />
              </div>

              <p className="mt-2 flex items-center justify-center gap-2 text-sm text-ink-3">
                <IconDrag className="h-3.5 w-3.5" />
                Drag to rotate
              </p>
            </div>
          </Reveal>

          {/* Spec list. One row open at a time, like Apple's tech-specs
              accordion — it keeps the column from becoming a wall of chips. */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={VIEWPORT}
            variants={staggerVariants(0.07)}
            className="overflow-hidden rounded-[1.75rem] border border-line bg-elevated"
          >
            {SKILL_GROUPS.map((category) => {
              const Icon = GROUP_ICONS[category.id];
              const open = openId === category.id;

              return (
                <motion.div
                  key={category.id}
                  variants={revealVariants}
                  transition={transition}
                  className="hairline-b last:border-b-0"
                >
                  <h3>
                    <button
                      type="button"
                      onClick={() => setOpenId(open ? '' : category.id)}
                      aria-expanded={open}
                      aria-controls={`panel-${category.id}`}
                      className="flex w-full items-center gap-4 px-6 py-5 text-left transition-colors duration-300 hover:bg-surface sm:px-7"
                    >
                      <span
                        className={cn(
                          'grid h-10 w-10 shrink-0 place-items-center rounded-xl transition-colors duration-500',
                          open ? 'bg-accent text-canvas' : 'bg-surface text-ink-2'
                        )}
                      >
                        <Icon className="h-5 w-5" />
                      </span>

                      <span className="flex-1">
                        <span className="tracking-headline block text-lg font-semibold text-ink">
                          {category.title}
                        </span>
                        <span className="mt-0.5 block text-sm text-ink-3">
                          {category.items.length} technologies
                        </span>
                      </span>

                      {/* Plus that rotates into a minus. */}
                      <span aria-hidden className="relative h-4 w-4 shrink-0 text-ink-3">
                        <span className="absolute left-0 top-1/2 h-px w-4 -translate-y-1/2 bg-current" />
                        <span
                          className={cn(
                            'absolute left-1/2 top-0 h-4 w-px -translate-x-1/2 bg-current transition-transform duration-500',
                            'ease-[cubic-bezier(0.25,0.1,0.25,1)]',
                            open ? 'scale-y-0' : 'scale-y-100'
                          )}
                        />
                      </span>
                    </button>
                  </h3>

                  {/* Grid-rows trick: animates height to `auto` on the GPU
                      without measuring the content first. */}
                  <div
                    id={`panel-${category.id}`}
                    className={cn(
                      'grid transition-[grid-template-rows,opacity] duration-500',
                      'ease-[cubic-bezier(0.25,0.1,0.25,1)]',
                      open ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                    )}
                  >
                    <div className="overflow-hidden">
                      <div className="px-6 pb-6 sm:px-7">
                        <p className="mb-4 max-w-md text-[0.95rem] leading-relaxed text-ink-2">
                          {category.blurb}
                        </p>
                        <ul className="flex flex-wrap gap-2">
                          {category.items.map((item) => (
                            <li
                              key={item}
                              className="rounded-full border border-line bg-surface px-3 py-1.5 text-sm text-ink-2 transition-colors duration-300 hover:border-accent hover:text-ink"
                            >
                              {item}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </motion.div>
        </div>

        <Reveal delay={0.1} className="mt-16">
          <Marquee items={MARQUEE} />
        </Reveal>
      </Container>
    </Section>
  );
}
