import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useScroll, useSpring } from 'motion/react';
import { IconMenu, IconClose, IconDownload } from './icons';
import { ThemeToggle } from './ThemeToggle';
import { useActiveSection } from '../lib/useActiveSection';
import { cn } from '../lib/cn';
import type { Theme } from '../lib/useTheme';
import { PROFILE } from '../content/profile';

const LINKS = [
  { id: 'about', label: 'About' },
  { id: 'experience', label: 'Experience' },
  { id: 'work', label: 'Work' },
  { id: 'skills', label: 'Skills' },
  { id: 'contact', label: 'Contact' },
] as const;

const IDS = LINKS.map((l) => l.id);

export function Nav({ theme, onToggleTheme }: { theme: Theme; onToggleTheme: () => void }) {
  const [condensed, setCondensed] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const active = useActiveSection(IDS);

  // Reading progress hairline across the very top of the viewport.
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 220, damping: 40, mass: 0.4 });

  useEffect(() => {
    const onScroll = () => setCondensed(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // A fixed, scroll-locking sheet that outlives a resize past the breakpoint
  // would trap the page, so close it when the viewport goes wide.
  useEffect(() => {
    if (!menuOpen) return;
    const mq = window.matchMedia('(min-width: 1024px)');
    const close = () => setMenuOpen(false);
    mq.addEventListener('change', close);
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && close();
    window.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      mq.removeEventListener('change', close);
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [menuOpen]);

  const go = (id: string) => {
    setMenuOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <>
      <motion.div
        className="fixed inset-x-0 top-0 z-[60] h-px origin-left bg-ink"
        style={{ scaleX: progress }}
        aria-hidden
      />

      <header className="safe-x fixed inset-x-0 top-0 z-50 flex justify-center pt-3 sm:pt-4">
        <nav
          aria-label="Primary"
          className={cn(
            'flex w-full max-w-5xl items-center gap-2 rounded-full transition-all duration-500',
            'ease-[cubic-bezier(0.25,0.1,0.25,1)]',
            condensed
              ? 'glass px-3 py-2 shadow-float sm:px-4'
              : 'border border-transparent bg-transparent px-3 py-2.5 sm:px-4'
          )}
        >
          <a
            href="#top"
            onClick={(e) => {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="tap-safe mr-auto flex items-center gap-2.5 rounded-full px-1 text-ink"
          >
            {/* Monochrome monogram. apple.com's own mark is a single flat
                glyph in the text colour — a coloured gradient badge is the
                one thing their nav would never do. */}
            <span className="grid h-7 w-7 place-items-center rounded-[7px] bg-ink text-[0.65rem] font-semibold tracking-tight text-canvas">
              AK
            </span>
            <span className="tracking-headline whitespace-nowrap text-[0.95rem] font-semibold">
              {PROFILE.shortName}
            </span>
          </a>

          {/* Desktop links. The active pill is a shared layout element, so it
              glides between items instead of cross-fading. */}
          <ul className="hidden items-center gap-1 lg:flex">
            {LINKS.map((link) => (
              <li key={link.id}>
                <button
                  type="button"
                  onClick={() => go(link.id)}
                  aria-current={active === link.id ? 'true' : undefined}
                  className={cn(
                    'relative rounded-full px-3.5 py-1.5 text-sm transition-colors duration-300',
                    active === link.id ? 'text-ink' : 'text-ink-2 hover:text-ink'
                  )}
                >
                  {active === link.id && (
                    <motion.span
                      layoutId="nav-pill"
                      transition={{ type: 'spring', stiffness: 420, damping: 36 }}
                      className="absolute inset-0 -z-10 rounded-full bg-accent-soft"
                    />
                  )}
                  {link.label}
                </button>
              </li>
            ))}
          </ul>

          <div className="ml-auto flex items-center gap-2 lg:ml-2">
            <ThemeToggle theme={theme} onToggle={onToggleTheme} />

            <a
              href="/resume.pdf"
              download
              className="tap-safe hidden items-center gap-1.5 rounded-full bg-ink px-4 py-1.5 text-sm font-medium text-canvas transition-opacity duration-300 hover:opacity-85 sm:inline-flex"
            >
              <IconDownload className="h-3.5 w-3.5" />
              Resume
            </a>

            <button
              type="button"
              onClick={() => setMenuOpen((v) => !v)}
              aria-label={menuOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={menuOpen}
              className="tap-safe grid h-8 w-8 place-items-center rounded-full border border-line text-ink lg:hidden"
            >
              {menuOpen ? <IconClose className="h-4 w-4" /> : <IconMenu className="h-4 w-4" />}
            </button>
          </div>
        </nav>
      </header>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-40 lg:hidden"
          >
            <button
              aria-label="Close menu"
              onClick={() => setMenuOpen(false)}
              className="absolute inset-0 bg-canvas/80 backdrop-blur-xl"
            />
            <motion.ul
              initial={{ y: -12, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -12, opacity: 0 }}
              transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
              className="relative mx-4 mt-20 overflow-hidden rounded-3xl border border-line bg-elevated shadow-hover"
            >
              {LINKS.map((link) => (
                <li key={link.id} className="hairline-b last:border-b-0">
                  <button
                    type="button"
                    onClick={() => go(link.id)}
                    className="flex w-full items-center justify-between px-6 py-4 text-left text-lg text-ink"
                  >
                    {link.label}
                    {active === link.id && (
                      <span className="h-1.5 w-1.5 rounded-full bg-ink" />
                    )}
                  </button>
                </li>
              ))}
              <li>
                <a
                  href="/resume.pdf"
                  download
                  className="flex items-center gap-2 px-6 py-4 text-lg text-ink"
                >
                  <IconDownload className="h-4 w-4" />
                  Download résumé
                </a>
              </li>
            </motion.ul>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
