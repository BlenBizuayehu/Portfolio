import React from 'react';
import { COMPANY_PROJECTS } from '../data/portfolio';
import { ArrowUpRight, BrowserFrame, Reveal, SectionHeading } from './ui';
import { Magnetic } from './motion';

// Company work sits on a light "paper" surface so it reads as a different kind of work.
const Company: React.FC = () => (
  <section id="company" className="relative bg-paper py-24 text-paper-ink md:py-36">
    <div className="page">
      <SectionHeading
        tone="light"
        number="02"
        label="Company projects"
        title={<>Shipping inside<br /><span className="italic text-paper-mute">a real team.</span></>}
        intro="Work done as part of a company engineering team. The platforms are team efforts; below is what I contributed."
      />

      {COMPANY_PROJECTS.map((p) => (
        <article key={p.title} className="grid gap-12 lg:grid-cols-12 lg:gap-14">
          <Reveal className="lg:col-span-7">
            <BrowserFrame shots={[p.shot]} title={p.title} tone="light" />
            <dl className="mt-8 grid grid-cols-2 gap-6 border-t border-paper-ink/15 pt-6 sm:grid-cols-3">
              <div><dt className="eyebrow !text-paper-mute">Company</dt><dd className="mt-2 text-[15px]">{p.company}</dd></div>
              <div><dt className="eyebrow !text-paper-mute">Product</dt><dd className="mt-2 text-[15px]">{p.kind}</dd></div>
              <div className="col-span-2 sm:col-span-1"><dt className="eyebrow !text-paper-mute">My role</dt><dd className="mt-2 text-[15px]">Full-stack developer (team member)</dd></div>
            </dl>
          </Reveal>

          <Reveal delay={120} className="lg:col-span-5">
            <span className="inline-flex items-center gap-2 rounded-full border border-paper-ink/20 px-3 py-1 font-mono text-[11px] text-paper-mute">
              <span className="h-1.5 w-1.5 rounded-full bg-[#e8892f]" /> Company project · {p.company}
            </span>
            <h3 className="mt-6 font-display text-5xl leading-none sm:text-6xl">{p.title}</h3>
            <p className="mt-5 text-[15px] leading-relaxed text-paper-mute">{p.description}</p>

            <h4 className="eyebrow mt-9 !text-paper-ink">What I worked on</h4>
            <ol className="relative isolate mt-4 space-y-0 border-t border-paper-ink/15">
              {p.contribution.map((c, i) => (
                <Reveal as="li" key={c.title} delay={i * 70} className="group relative flex gap-4 overflow-hidden border-b border-paper-ink/15 py-3.5 pl-3 text-[14px] leading-snug">
                  <span className="absolute inset-y-0 left-0 w-[3px] origin-bottom scale-y-0 bg-[#e8892f] transition-transform duration-500 group-hover:scale-y-100" aria-hidden="true" />
                  <span className="absolute inset-0 -z-10 origin-left scale-x-0 bg-paper-2/70 transition-transform duration-500 group-hover:scale-x-100" aria-hidden="true" />
                  <span className="pt-0.5 font-mono text-[11px] text-paper-mute transition-colors group-hover:text-[#c4691a]">{String(i + 1).padStart(2, '0')}</span>
                  <span className="transition-transform duration-500 group-hover:translate-x-1">
                    <span className="font-medium text-paper-ink">{c.title}</span>
                    <span className="text-paper-mute"> · {c.detail}</span>
                  </span>
                </Reveal>
              ))}
            </ol>

            <ul className="mt-7 flex flex-wrap gap-2" aria-label="Technologies">
              {p.stack.map((s) => (
                <li key={s} className="rounded-full border border-paper-ink/20 px-3 py-1 font-mono text-[11px] text-paper-mute">{s}</li>
              ))}
            </ul>

            <div className="mt-9 flex flex-wrap items-center gap-4">
              <Magnetic>
                <a href={p.liveUrl} target="_blank" rel="noopener noreferrer" className="btn-ink group">
                  Live website <ArrowUpRight className="h-4 w-4 transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </a>
              </Magnetic>
              <span className="text-xs text-paper-mute">Source code is private to the company.</span>
            </div>
          </Reveal>
        </article>
      ))}
    </div>
  </section>
);

export default Company;
