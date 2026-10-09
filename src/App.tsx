import { Nav } from './components/Nav';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Experience } from './components/Experience';
import { Projects } from './components/Projects';
import { Skills } from './components/Skills';
import { Contact } from './components/Contact';
import { useTheme } from './lib/useTheme';

export default function App() {
  const { theme, toggle } = useTheme();

  return (
    <>
      {/* Keyboard users land here first; the nav is fixed, so a skip link is
          the only way past it without tabbing the whole menu. */}
      <a
        href="#about"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[70] focus:rounded-full focus:bg-ink focus:px-5 focus:py-2.5 focus:text-sm focus:text-canvas"
      >
        Skip to content
      </a>

      <Nav theme={theme} onToggleTheme={toggle} />

      <main className="bg-canvas">
        {/* `themeKey` forces each WebGL scene to rebuild with the new palette
            when the appearance changes — shaders read their colours once, at
            setup, so a plain CSS variable swap would not reach them. */}
        <Hero themeKey={theme} />
        <About />
        <Experience />
        <Projects />
        <Skills themeKey={theme} />
        <Contact themeKey={theme} />
      </main>
    </>
  );
}
