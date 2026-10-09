import { motion } from 'motion/react';
import { Github, Linkedin } from 'lucide-react';
import { IconArrowUpRight, IconMail, IconPin } from './icons';
import type { IconComponent } from './icons/types';
import { Container } from './primitives/Section';
import { Reveal } from './primitives/Reveal';
import { Button } from './primitives/Button';
import { Magnetic } from './primitives/Magnetic';
import { SplitText } from './primitives/SplitText';
import { GradientFieldLazy } from '../three/lazy';
import { VIEWPORT, revealVariants, staggerVariants, transition } from '../lib/motion';

import { LEDES, PROFILE } from '../content/profile';

const EMAIL = PROFILE.email;

interface Channel {
  icon: IconComponent;
  label: string;
  value: string;
  href?: string;
}

const CHANNELS: Channel[] = [
  { icon: IconMail, label: 'Email', value: EMAIL, href: `mailto:${EMAIL}` },
  {
    icon: Linkedin,
    label: 'LinkedIn',
    value: PROFILE.name,
    href: PROFILE.linkedin,
  },
  {
    icon: Github,
    label: 'GitHub',
    value: PROFILE.githubHandle,
    href: PROFILE.github,
  },
  { icon: IconPin, label: 'Location', value: PROFILE.location },
];

export function Contact({ themeKey }: { themeKey: string }) {
  return (
    <footer id="contact" className="relative overflow-hidden bg-canvas pt-24 sm:pt-32">
      <GradientFieldLazy themeKey={themeKey} intensity="strong" />

      <Container className="relative">
        <div className="mx-auto max-w-3xl text-center">
          <Reveal>
            <p className="mb-5 text-sm font-semibold uppercase tracking-[0.18em] text-ink-3">
              Get in touch
            </p>
          </Reveal>

          <SplitText
            as="h2"
            text="Let's build something."
            stagger={0.08}
            className="tracking-display text-[clamp(2.25rem,6.5vw,4.5rem)] font-semibold leading-[1.02] text-ink"
          />

          <Reveal delay={0.15}>
            <p className="mx-auto mt-6 max-w-xl text-balance text-lg leading-relaxed text-ink-2 sm:text-xl">
              {LEDES.contact}
            </p>
          </Reveal>

          <Reveal delay={0.25}>
            <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row sm:gap-4">
              <Magnetic>
                <Button href={`mailto:${EMAIL}`}>
                  <IconMail className="h-4 w-4" />
                  Say hello
                </Button>
              </Magnetic>
              <Magnetic>
                <Button
                  variant="secondary"
                  href={PROFILE.linkedin}
                  external
                >
                  <Linkedin className="h-4 w-4" />
                  Connect on LinkedIn
                </Button>
              </Magnetic>
            </div>
          </Reveal>
        </div>

        {/* Channel grid. A hairline 1px-gap grid, which is how Apple builds a
            spec table without drawing any actual borders. */}
        <motion.ul
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT}
          variants={staggerVariants(0.07)}
          className="mx-auto mt-20 grid max-w-4xl grid-cols-1 gap-px overflow-hidden rounded-[1.75rem] border border-line bg-line sm:grid-cols-2"
        >
          {CHANNELS.map((channel) => {
            const Icon = channel.icon;
            const external = channel.href?.startsWith('http');

            const inner = (
              <>
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-surface text-ink-2 transition-colors duration-500 group-hover:bg-accent group-hover:text-canvas">
                  <Icon className="h-5 w-5" />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block text-xs uppercase tracking-[0.14em] text-ink-3">
                    {channel.label}
                  </span>
                  <span className="mt-1 block truncate text-[0.975rem] font-medium text-ink">
                    {channel.value}
                  </span>
                </span>
                {channel.href && (
                  <IconArrowUpRight className="h-4 w-4 shrink-0 text-ink-3 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-ink" />
                )}
              </>
            );

            return (
              <motion.li
                key={channel.label}
                variants={revealVariants}
                transition={transition}
                className="bg-glass backdrop-blur-xl"
              >
                {channel.href ? (
                  <a
                    href={channel.href}
                    target={external ? '_blank' : undefined}
                    rel={external ? 'noopener noreferrer' : undefined}
                    className="group flex items-center gap-4 px-6 py-6 transition-colors duration-300 hover:bg-surface/60"
                  >
                    {inner}
                  </a>
                ) : (
                  <div className="group flex items-center gap-4 px-6 py-6">{inner}</div>
                )}
              </motion.li>
            );
          })}
        </motion.ul>

        <div className="hairline-t mt-20 flex flex-col items-center justify-between gap-4 py-8 sm:flex-row">
          <p className="text-sm text-ink-3">
            © {new Date().getFullYear()} {PROFILE.name}
          </p>
          <p className="text-sm text-ink-3">
            Built with React, Three.js and Tailwind CSS
          </p>
        </div>
      </Container>
    </footer>
  );
}
