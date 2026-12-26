import React, { useState } from 'react';
import { PROJECT_NAMES, SKILL_GROUPS } from '../data/portfolio';
import { Reveal, SectionHeading } from './ui';
import { spotlight } from './motion';

const FILTERS = ['all', 'inventory', 'elysian', 'neural', 'adadi'] as const;

// Skills shown in context: pick a project to see what it was built with; hover a skill to see
// where it is used. No percentages, no progress bars.
const Skills: React.FC = () => {
  const [project, setProject] = useState<(typeof FILTERS)[number]>('all');
  const [hovered, setHovered] = useState<string | null>(null);

  return (
    <section id="skills" className="relative py-24 md:py-36">
      <div className="page">
        <SectionHeading
          number="03"
          label="Skills"
          title={<>A stack, proven<br /><span className="italic text-bone-2">in shipped work.</span></>}
          intro="Every skill here is tied to a project you can open. Choose a project to see what it was built with."
        />

        <Reveal className="mb-10 flex flex-wrap items-center gap-2" >
          <span className="eyebrow mr-2">Show</span>
          <div role="radiogroup" aria-label="Filter skills by project" className="flex flex-wrap gap-2">
            {FILTERS.map((f) => (
              <button
                key={f}
                role="radio"
                aria-checked={project === f}
                onClick={() => setProject(f)}
                className={`rounded-full border px-4 py-2 text-[13px] transition ${project === f ? 'border-signal bg-signal text-ink' : 'border-ink-line text-bone-2 hover:border-bone-3 hover:text-bone'}`}
              >
                {f === 'all' ? 'Everything' : PROJECT_NAMES[f]}
              </button>
            ))}
          </div>
        </Reveal>

        <div className="grid gap-px overflow-hidden rounded-2xl border border-ink-line bg-ink-line sm:grid-cols-2 lg:grid-cols-3">
          {SKILL_GROUPS.map((g, gi) => {
            const hoveredSkill = g.skills.find((s) => s.name === hovered);
            return (
              <Reveal key={g.title} delay={gi * 70} onPointerMove={spotlight} className="spotlight flex min-h-[260px] flex-col bg-ink p-7 transition-colors hover:bg-ink-2">
                <div className="flex items-baseline justify-between">
                  <h3 className="font-display text-3xl text-bone">{g.title}</h3>
                  <span className="font-mono text-[11px] text-bone-3">{String(gi + 1).padStart(2, '0')}</span>
                </div>
                <p className="mt-2 text-sm leading-relaxed text-bone-3">{g.blurb}</p>
                <ul className="mt-6 flex flex-wrap gap-2">
                  {g.skills.map((s) => {
                    const on = project === 'all' || s.used.includes(project);
                    return (
                      <li key={s.name}>
                        <button
                          type="button"
                          onMouseEnter={() => setHovered(s.name)}
                          onMouseLeave={() => setHovered(null)}
                          onFocus={() => setHovered(s.name)}
                          onBlur={() => setHovered(null)}
                          aria-describedby={`used-${gi}`}
                          className={`rounded-full border px-3.5 py-1.5 text-[13px] transition duration-300 ${on ? 'border-bone-3/50 text-bone hover:border-signal hover:text-signal' : 'border-ink-line text-bone-3/40'}`}
                        >
                          {s.name}
                        </button>
                      </li>
                    );
                  })}
                </ul>
                <p id={`used-${gi}`} className="mt-auto pt-6 font-mono text-[11px] text-bone-3" aria-live="polite">
                  {hoveredSkill
                    ? <>Used in <span className="text-signal">{hoveredSkill.used.map((u) => PROJECT_NAMES[u]).join(', ')}</span></>
                    : <span className="opacity-60">Hover a skill to see where it’s used</span>}
                </p>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Skills;
