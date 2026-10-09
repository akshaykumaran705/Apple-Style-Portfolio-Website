import { IconArrowUpRight } from './icons';
import { Container } from './primitives/Section';
import { SectionHeading } from './primitives/SectionHeading';
import { ScrollGallery } from './primitives/ScrollGallery';
import { Reveal } from './primitives/Reveal';
import { TiltCard, TiltSheen } from './primitives/TiltCard';
import { PROJECTS, type Project } from '../content/projects';
import { LEDES } from '../content/profile';
import { cn } from '../lib/cn';

/**
 * A highlight card, built the way apple.com builds its product highlights:
 * a tall portrait tile, the mark on a raised plinth over a soft field, and
 * the copy stacked underneath. Every card is identical — the grid
 * differentiates through content, not through six different colours.
 */
function ProjectCard({ project }: { project: Project }) {
  const Icon = project.icon;
  const hasLink = Boolean(project.link);

  const body = (
    <article
      className={cn(
        'group/card relative flex h-full flex-col overflow-hidden rounded-[1.75rem]',
        'border border-line bg-elevated shadow-soft',
        'transition-all duration-700 ease-[cubic-bezier(0.25,0.1,0.25,1)]',
        hasLink && 'group-hover/tilt:border-line-strong group-hover/tilt:shadow-hover'
      )}
    >
      {/* Tile */}
      <div className="relative aspect-[4/3] shrink-0 overflow-hidden">
        <div
          aria-hidden
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(120% 110% at 20% 10%, color-mix(in oklab, var(--accent) 11%, transparent), transparent 62%), radial-gradient(110% 110% at 85% 95%, color-mix(in oklab, var(--accent) 6%, transparent), transparent 60%)',
          }}
        />
        <div
          aria-hidden
          className="absolute inset-0 opacity-[0.5]"
          style={{
            backgroundImage:
              'linear-gradient(to right, var(--line) 1px, transparent 1px), linear-gradient(to bottom, var(--line) 1px, transparent 1px)',
            backgroundSize: '40px 40px',
            maskImage: 'radial-gradient(78% 78% at 50% 50%, #000, transparent 75%)',
            WebkitMaskImage: 'radial-gradient(78% 78% at 50% 50%, #000, transparent 75%)',
          }}
        />

        <div className="relative grid h-full place-items-center p-8">
          <div
            className={cn(
              'grid h-24 w-24 place-items-center rounded-[1.6rem] border border-line',
              'bg-glass shadow-float [transform:translateZ(45px)]',
              'transition-transform duration-700 ease-[cubic-bezier(0.25,0.1,0.25,1)]',
              'group-hover/tilt:-translate-y-1.5 group-hover/tilt:scale-[1.04]'
            )}
          >
            <Icon className="h-11 w-11 text-ink" />
          </div>
        </div>

        <TiltSheen />
      </div>

      {/* Copy */}
      <div className="flex flex-1 flex-col p-7">
        <p className="font-mono text-[0.7rem] uppercase tracking-wider text-ink-3">
          {project.period}
        </p>

        <h3 className="tracking-headline mt-3 text-2xl font-semibold text-ink">
          {project.title}
        </h3>
        <p className="mt-1.5 text-sm font-medium text-ink-2">{project.subtitle}</p>

        <p className="mt-4 text-[0.95rem] leading-relaxed text-ink-2">
          {project.description}
        </p>

        <dl className="mt-6 grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-line bg-line">
          {project.metrics.map((metric) => (
            <div key={metric} className="bg-surface px-3 py-2.5">
              <dd className="text-[0.72rem] font-medium leading-snug text-ink-2">
                {metric}
              </dd>
            </div>
          ))}
        </dl>

        <ul className="mt-4 flex flex-wrap gap-2">
          {project.tags.map((tag) => (
            <li
              key={tag}
              className="rounded-full border border-line bg-surface px-2.5 py-1 text-xs font-medium text-ink-2"
            >
              {tag}
            </li>
          ))}
        </ul>

        {hasLink && (
          <p className="mt-auto inline-flex items-center gap-1.5 pt-7 text-sm font-medium text-ink underline-offset-4 transition-all duration-300 group-hover/tilt:gap-2.5 group-hover/tilt:underline">
            View on GitHub
            <IconArrowUpRight className="h-4 w-4" />
          </p>
        )}
      </div>
    </article>
  );

  return (
    <TiltCard className="h-full" max={4}>
      {hasLink ? (
        <a
          href={project.link}
          target="_blank"
          rel="noopener noreferrer"
          className="block h-full rounded-[1.75rem]"
          aria-label={`${project.title} — ${project.subtitle}. Opens GitHub in a new tab.`}
        >
          {body}
        </a>
      ) : (
        // No repository to link to, so this stays a plain card rather than a
        // dead href a keyboard user would tab into for nothing.
        body
      )}
    </TiltCard>
  );
}

export function Projects() {
  return (
    // A forced-dark band. apple.com's sections carry `theme-dark`
    // intrinsically rather than following a preference, and that alternation
    // is most of what gives the page its rhythm.
    <section
      id="work"
      className="theme-dark relative scroll-mt-24 overflow-hidden bg-canvas py-24 text-ink sm:py-32 lg:py-40"
    >
      <div
        aria-hidden
        className="absolute inset-x-0 top-0 h-px"
        style={{
          background:
            'linear-gradient(90deg, transparent, var(--line-strong) 20%, var(--line-strong) 80%, transparent)',
        }}
      />

      <Container size="wide">
        <SectionHeading
          eyebrow="Selected work"
          title="Things I've shipped."
          lede={LEDES.work}
        />
      </Container>

      {/* Full-bleed scroller: the gutter padding keeps card one under the
          headline while the rest run off the edge of the screen. */}
      <Reveal>
        <ScrollGallery
          items={PROJECTS}
          keyFor={(p) => p.title}
          label="Selected projects"
          renderItem={(project) => <ProjectCard project={project} />}
        />
      </Reveal>
    </section>
  );
}
