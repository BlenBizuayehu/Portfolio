import React, { useRef } from 'react';
import { PERSONAL_PROJECTS, COMPANY_PROJECTS, PROFILE } from '../data/portfolio';
import { ArrowRight, Portrait } from './ui';
import { CountUp, Magnetic } from './motion';

const HEADLINE: { text: string; italic?: boolean }[][] = [
  [{ text: 'I' }, { text: 'build' }, { text: 'software' }],
  [{ text: 'that' }, { text: 'actually', italic: true }, { text: 'works.' }],
];

const TICKER = ['React', 'TypeScript', 'JavaScript', 'Node.js', 'Express', 'Python', 'Django', 'REST APIs', 'MongoDB', 'PostgreSQL', 'JWT & RBAC', 'Tailwind CSS', 'Rust · Tauri', 'Vercel', 'Render', 'Git'];

// Real screenshots fanned out behind the portrait; they drift with the pointer.
const previews = [
  { src: PERSONAL_PROJECTS[0].shots[0].src, label: 'Inventory', href: '#inventory' },
  { src: PERSONAL_PROJECTS[1].shots[0].src, label: 'Elysian', href: '#elysian' },
  { src: COMPANY_PROJECTS[0].shot.src, label: 'AdadiHealth', href: '#company' },
];

const Hero: React.FC = () => {
  const stage = useRef<HTMLDivElement>(null);
  let wordIndex = 0;

  const onMove = (e: React.PointerEvent<HTMLElement>) => {
    const el = stage.current;
    if (!el || e.pointerType !== 'mouse') return;
    const r = el.getBoundingClientRect();
    el.style.setProperty('--mx', ((e.clientX - r.left) / r.width - 0.5).toFixed(3));
    el.style.setProperty('--my', ((e.clientY - r.top) / r.height - 0.5).toFixed(3));
  };
  const onLeave = () => {
    stage.current?.style.setProperty('--mx', '0');
    stage.current?.style.setProperty('--my', '0');
  };

  return (
    <section id="top" className="relative overflow-hidden pt-[68px]" onPointerMove={onMove} onPointerLeave={onLeave}>
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <div className="absolute left-[60%] top-[-25%] h-[760px] w-[760px] -translate-x-1/2 rounded-full bg-signal/[0.06] blur-[150px]" />
        <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,.03)_1px,transparent_1px)] bg-[size:calc(100%/6)_100%] [mask-image:linear-gradient(to_bottom,black,transparent_80%)] md:bg-[size:calc(100%/12)_100%]" />
      </div>

      <div className="page relative grid items-center gap-16 pb-16 pt-12 lg:min-h-[calc(100svh-68px-74px)] lg:grid-cols-12 lg:gap-8 lg:py-10">
        <div className="lg:col-span-7">
          <p className="eyebrow fade-in mb-8 flex items-center gap-3">
            <span className="h-px w-10 bg-bone-3" />
            {PROFILE.role}
          </p>

          <h1 className="font-display text-[3.5rem] leading-[0.95] tracking-[-0.02em] text-bone sm:text-[5.2rem] lg:text-[6.2rem] xl:text-[7rem]">
            <span className="sr-only">{PROFILE.name}, {PROFILE.role}. </span>
            {HEADLINE.map((line, li) => (
              <span key={li} className="rise block" aria-hidden="true">
                {line.map((w) => {
                  const delay = 120 + wordIndex++ * 90;
                  return (
                    <span key={w.text} className="mr-[0.2em]">
                      <span className={w.italic ? 'italic text-signal' : ''} style={{ animationDelay: `${delay}ms` }}>{w.text}</span>
                    </span>
                  );
                })}
              </span>
            ))}
          </h1>

          <p className="fade-in mt-8 max-w-xl text-[17px] leading-relaxed text-bone-2" style={{ animationDelay: '700ms' }}>
            Hi, I’m <span className="text-bone">{PROFILE.name}</span>. {PROFILE.summary}
          </p>

          <div className="fade-in mt-10 flex flex-wrap items-center gap-3" style={{ animationDelay: '850ms' }}>
            <Magnetic>
              <a href="#work" className="btn-primary group">
                See the work <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
              </a>
            </Magnetic>
            <a href="#contact" className="btn-ghost">Get in touch</a>
          </div>

          <dl className="fade-in mt-14 grid max-w-lg grid-cols-3 border-t border-ink-line pt-6" style={{ animationDelay: '1000ms' }}>
            {([
              [PERSONAL_PROJECTS.length, 'featured projects'],
              [PERSONAL_PROJECTS.filter((p) => p.liveUrl).length, 'live, try-it-now apps'],
              [COMPANY_PROJECTS.length, 'company platform'],
            ] as const).map(([n, l]) => (
              <div key={l} className="flex flex-col-reverse">
                <dt className="mt-1 text-xs text-bone-3">{l}</dt>
                <dd className="font-display text-4xl text-bone"><CountUp value={n} duration={1100} /></dd>
              </div>
            ))}
          </dl>
        </div>

        <div
          ref={stage}
          className="fade-in relative mx-auto w-full max-w-[440px] lg:col-span-5 lg:max-w-none"
          style={{ animationDelay: '400ms', ['--mx' as string]: 0, ['--my' as string]: 0 }}
        >
          <div className="relative mx-auto aspect-[4/5] w-[72%] lg:w-[74%]">
            {previews.map((p, i) => {
              const dir = i - 1; // -1, 0, 1
              return (
                <a
                  key={p.label}
                  href={p.href}
                  aria-label={`Jump to ${p.label}`}
                  className="group absolute left-1/2 top-1/2 w-[96%] overflow-hidden rounded-xl border border-ink-line bg-ink-3 shadow-2xl transition-transform duration-700 ease-out hover:!z-30"
                  style={{
                    transform: `translate(-50%, -50%) translate(calc(${dir * 52}% + var(--mx) * ${dir * 36 + 8}px), calc(${-56 + i * 56}% + var(--my) * 22px)) rotate(calc(${dir * 6}deg + var(--mx) * ${dir * 3}deg))`,
                    zIndex: 1,
                  }}
                >
                  <img src={p.src} alt="" className="aspect-[16/10] w-full object-cover object-top opacity-60 transition duration-500 group-hover:opacity-100" />
                  <span className="absolute bottom-2 left-2 rounded-full bg-ink/85 px-2.5 py-1 font-mono text-[10px] text-bone backdrop-blur">{p.label}</span>
                </a>
              );
            })}
            <div
              className="pointer-events-none relative z-20 h-full transition-transform duration-700 ease-out"
              style={{ transform: 'translate(calc(var(--mx) * -12px), calc(var(--my) * -12px))' }}
            >
              <Portrait />
            </div>
          </div>
        </div>
      </div>

      <div className="marquee-wrap relative overflow-hidden border-y border-ink-line bg-ink-2/50 py-5 [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]">
        <p className="sr-only">Technologies I work with: {TICKER.join(', ')}</p>
        <div className="marquee" aria-hidden="true">
          {[...TICKER, ...TICKER].map((t, i) => (
            <span key={i} className="flex items-center gap-8 whitespace-nowrap pr-8 font-display text-2xl italic text-bone-2 sm:text-3xl">
              {t}<span className="h-1.5 w-1.5 rounded-full bg-signal/70" />
            </span>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Hero;
