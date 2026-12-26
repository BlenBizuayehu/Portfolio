import React from 'react';
import { PERSONAL_PROJECTS, MORE_PROJECTS, PROFILE, type Project } from '../data/portfolio';
import { ArrowUpRight, BrowserFrame, GithubIcon, Reveal, SectionHeading } from './ui';
import { Magnetic } from './motion';

const ProjectShowcase: React.FC<{ project: Project; flip: boolean }> = ({ project, flip }) => (
  <article id={project.id} className="scroll-mt-24 border-t border-ink-line py-16 md:py-24">
    <div className="grid gap-10 lg:grid-cols-12 lg:gap-14">
      <Reveal className={`lg:col-span-7 ${flip ? 'lg:order-2' : ''}`}>
        <BrowserFrame shots={project.shots} title={project.title} accent={project.accent} />
        {project.note && <p className="mt-3 font-mono text-[11px] text-bone-3">{project.note}</p>}
      </Reveal>

      <Reveal delay={120} className={`flex flex-col lg:col-span-5 ${flip ? 'lg:order-1' : ''}`}>
        <div className="flex items-center gap-4">
          <span className="font-display text-5xl italic leading-none" style={{ color: project.accent }}>{project.index}</span>
          <span className="eyebrow">{project.kind}</span>
        </div>
        <h3 className="mt-6 font-display text-4xl leading-[1.05] text-bone sm:text-5xl">{project.title}</h3>
        <p className="mt-5 text-lg leading-relaxed text-bone">{project.tagline}</p>
        <p className="mt-4 text-[15px] leading-relaxed text-bone-2">{project.description}</p>

        <ul className="mt-7 space-y-2.5">
          {project.highlights.map((h) => (
            <li key={h} className="flex gap-3 text-[14px] leading-snug text-bone-2">
              <span className="mt-[7px] h-1.5 w-1.5 shrink-0 rounded-full" style={{ background: project.accent }} />
              {h}
            </li>
          ))}
        </ul>

        <ul className="mt-7 flex flex-wrap gap-2" aria-label="Built with">
          {project.stack.map((s) => <li key={s} className="chip">{s}</li>)}
        </ul>

        <div className="mt-9 flex flex-wrap gap-3">
          {project.liveUrl && (
            <Magnetic>
              <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="btn-primary group">
                Live website <ArrowUpRight className="h-4 w-4 transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </a>
            </Magnetic>
          )}
          {project.githubUrl && (
            <a href={project.githubUrl} target="_blank" rel="noopener noreferrer" className="btn-ghost">
              <GithubIcon /> Source code
            </a>
          )}
        </div>
      </Reveal>
    </div>
  </article>
);

const Projects: React.FC = () => (
  <section id="work" className="relative py-24 md:py-36">
    <div className="page">
      <SectionHeading
        number="01"
        label="Personal projects"
        title={<>Real products,<br /><span className="italic text-bone-2">not demos of demos.</span></>}
        intro="Each one is deployed and usable right now. Open the live site, click around, then read the code."
      />
      {PERSONAL_PROJECTS.map((p, i) => <ProjectShowcase key={p.id} project={p} flip={i % 2 === 1} />)}

      <div className="border-t border-ink-line pt-16 md:pt-20">
        <Reveal className="mb-8 flex items-end justify-between gap-6">
          <h3 className="font-display text-3xl text-bone sm:text-4xl">More things I’ve built</h3>
          <a href={`${PROFILE.links.github}?tab=repositories`} target="_blank" rel="noopener noreferrer" className="link-underline hidden shrink-0 text-sm text-bone-2 hover:text-bone sm:inline">
            All repositories ↗
          </a>
        </Reveal>
        <ul className="divide-y divide-ink-line border-y border-ink-line">
          {MORE_PROJECTS.map((p, i) => (
            <Reveal as="li" key={p.title} delay={i * 80} className="group grid gap-3 py-6 transition-colors md:grid-cols-12 md:items-center md:gap-6 md:hover:bg-ink-2/60 md:px-4">
              <h4 className="text-lg font-medium text-bone md:col-span-3">{p.title}</h4>
              <p className="text-sm leading-relaxed text-bone-2 md:col-span-5">{p.description}</p>
              <p className="font-mono text-[11px] text-bone-3 md:col-span-2">{p.stack.join(' · ')}</p>
              <div className="flex gap-4 text-sm md:col-span-2 md:justify-end">
                {p.liveUrl && <a href={p.liveUrl} target="_blank" rel="noopener noreferrer" className="link-underline text-bone hover:text-signal">Live ↗</a>}
                <a href={p.githubUrl} target="_blank" rel="noopener noreferrer" className="link-underline text-bone-2 hover:text-bone">Code ↗</a>
              </div>
            </Reveal>
          ))}
        </ul>
      </div>
    </div>
  </section>
);

export default Projects;
