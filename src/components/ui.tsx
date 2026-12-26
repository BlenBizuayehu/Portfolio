import React, { useEffect, useRef, useState } from 'react';
import { PROFILE, PROFILE_PHOTO, type Shot } from '../data/portfolio';
import { Tilt, useParallax } from './motion';

// Fades content up the first time it scrolls into view.
export const Reveal: React.FC<{ children: React.ReactNode; delay?: number; className?: string; as?: 'div' | 'li' | 'article'; onPointerMove?: React.PointerEventHandler<HTMLElement> }> = ({
  children, delay = 0, className = '', as: Tag = 'div', onPointerMove,
}) => {
  const ref = useRef<HTMLElement | null>(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === 'undefined') { setInView(true); return; }
    const io = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) { setInView(true); io.disconnect(); }
    }, { rootMargin: '0px 0px -10% 0px', threshold: 0.08 });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <Tag
      ref={ref as React.Ref<never>}
      className={`reveal ${inView ? 'is-in' : ''} ${className}`}
      style={{ transitionDelay: `${delay}ms` }}
      onPointerMove={onPointerMove}
    >
      {children}
    </Tag>
  );
};

export const SectionHeading: React.FC<{ number: string; label: string; title: React.ReactNode; intro?: string; tone?: 'dark' | 'light' }> = ({
  number, label, title, intro, tone = 'dark',
}) => (
  <Reveal className="mb-14 grid gap-6 md:mb-20 md:grid-cols-12 md:items-end">
    <div className="md:col-span-7">
      <p className={`eyebrow mb-5 ${tone === 'light' ? '!text-paper-mute' : ''}`}>
        <span className={tone === 'light' ? 'text-paper-ink' : 'text-signal'}>{number}</span>
        <span className="mx-3 opacity-40">/</span>{label}
      </p>
      <h2 className={`wipe font-display text-[2.6rem] leading-[1.02] tracking-[-0.01em] sm:text-6xl md:text-7xl ${tone === 'light' ? 'text-paper-ink' : 'text-bone'}`}>
        {title}
      </h2>
    </div>
    {intro && (
      <p className={`max-w-md text-[15px] leading-relaxed md:col-span-5 md:justify-self-end ${tone === 'light' ? 'text-paper-mute' : 'text-bone-2'}`}>
        {intro}
      </p>
    )}
  </Reveal>
);

type IconProps = { className?: string };
export const ArrowUpRight: React.FC<IconProps> = ({ className = 'h-4 w-4' }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M7 17 17 7M8 7h9v9" /></svg>
);
export const ArrowRight: React.FC<IconProps> = ({ className = 'h-4 w-4' }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
);
export const GithubIcon: React.FC<IconProps> = ({ className = 'h-4 w-4' }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2a10 10 0 0 0-3.16 19.5c.5.09.68-.22.68-.48v-1.7c-2.78.6-3.37-1.34-3.37-1.34-.45-1.15-1.1-1.46-1.1-1.46-.91-.62.07-.61.07-.61 1 .07 1.53 1.03 1.53 1.03.9 1.53 2.36 1.09 2.94.83.09-.65.35-1.09.63-1.34-2.22-.25-4.56-1.11-4.56-4.95 0-1.09.39-1.98 1.03-2.68-.1-.25-.45-1.27.1-2.64 0 0 .84-.27 2.75 1.02a9.58 9.58 0 0 1 5 0c1.91-1.29 2.75-1.02 2.75-1.02.55 1.37.2 2.39.1 2.64.64.7 1.03 1.59 1.03 2.68 0 3.85-2.34 4.7-4.57 4.95.36.31.68.92.68 1.85v2.74c0 .27.18.58.69.48A10 10 0 0 0 12 2z" /></svg>
);
export const LinkedinIcon: React.FC<IconProps> = ({ className = 'h-4 w-4' }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" /></svg>
);
export const TelegramIcon: React.FC<IconProps> = ({ className = 'h-4 w-4' }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M9.78 18.24c.26 0 .46-.09.61-.26l2.36-2.28 4.72 3.53c.82.52 1.4.24 1.62-.73l3.24-15.2c.28-1.1-.42-1.58-1.18-1.3l-18.42 7.1c-1.08.42-.98 1.02.12 1.3l4.64 1.45 10.9-6.8c.52-.32.98-.14.58.18l-8.8 7.9-1.02 5.06c.46.46 1.02.48 1.48.3z" /></svg>
);

// A browser window around a real screenshot. Several shots become tabs.
export const BrowserFrame: React.FC<{ shots: Shot[]; title: string; accent?: string; tone?: 'dark' | 'light' }> = ({
  shots, title, accent = '#d6f26b', tone = 'dark',
}) => {
  const [active, setActive] = useState(0);
  const shot = shots[active];
  const dark = tone === 'dark';
  const parallax = useParallax<HTMLDivElement>(22);
  return (
    <Tilt>
    <figure className={`shot group overflow-hidden rounded-2xl border shadow-[0_40px_80px_-30px_rgba(0,0,0,.7)] ${dark ? 'border-ink-line bg-ink-3' : 'border-paper-ink/15 bg-white'}`}>
      <div className={`flex items-center gap-3 border-b px-4 py-3 ${dark ? 'border-ink-line' : 'border-paper-ink/10'}`}>
        <div className="flex gap-1.5" aria-hidden="true">
          <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]/80" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]/80" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]/80" />
        </div>
        <div className={`mx-auto flex min-w-0 max-w-[70%] items-center gap-2 truncate rounded-md px-3 py-1 font-mono text-[11px] ${dark ? 'bg-ink-2 text-bone-3' : 'bg-paper text-paper-mute'}`}>
          <svg className="h-3 w-3 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><rect x="5" y="11" width="14" height="10" rx="2" /><path d="M8 11V7a4 4 0 0 1 8 0v4" /></svg>
          <span className="truncate">{shot.url}</span>
        </div>
        <span className="w-[46px]" aria-hidden="true" />
      </div>
      <div className="relative aspect-[16/10] overflow-hidden">
        <div ref={parallax} className="absolute inset-0 will-change-transform">
        {shots.map((s, i) => (
          <img
            key={s.src}
            src={s.src}
            alt={`${title}: ${s.label}`}
            loading="lazy"
            decoding="async"
            width={1600}
            height={1000}
            className={`absolute inset-0 h-full w-full object-cover object-top ${i === active ? 'opacity-100' : 'opacity-0'}`}
          />
        ))}
        </div>
      </div>
      {shots.length > 1 && (
        <div role="tablist" aria-label={`${title} views`} className={`flex gap-1 border-t p-2 ${dark ? 'border-ink-line' : 'border-paper-ink/10'}`}>
          {shots.map((s, i) => (
            <button
              key={s.label}
              role="tab"
              aria-selected={i === active}
              onClick={() => setActive(i)}
              className={`flex-1 rounded-lg px-3 py-2 font-mono text-[11px] transition ${i === active ? 'text-ink' : dark ? 'text-bone-3 hover:text-bone' : 'text-paper-mute hover:text-paper-ink'}`}
              style={i === active ? { background: accent } : undefined}
            >
              {s.label}
            </button>
          ))}
        </div>
      )}
    </figure>
    </Tilt>
  );
};

// The profile photograph, or an intentional monogram until the photo is added.
export const Portrait: React.FC<{ className?: string; size?: 'lg' | 'md' }> = ({ className = '', size = 'lg' }) => (
  <div className={`relative ${className}`}>
    <div className="absolute -inset-3 rounded-[2rem] border border-ink-line" aria-hidden="true" />
    <div className="relative aspect-[4/5] overflow-hidden rounded-[1.6rem] bg-gradient-to-br from-ink-3 via-ink-2 to-ink">
      {PROFILE_PHOTO ? (
        <img src={PROFILE_PHOTO} alt={`Portrait of ${PROFILE.name}`} className="h-full w-full object-cover object-top" />
      ) : (
        <div className="flex h-full w-full flex-col items-center justify-center" role="img" aria-label={`${PROFILE.name} monogram`}>
          <span className={`font-display italic text-bone/90 ${size === 'lg' ? 'text-[7rem] sm:text-[9rem]' : 'text-8xl'}`}>{PROFILE.initials}</span>
          <span className="eyebrow mt-2">{PROFILE.role}</span>
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(214,242,107,.12),transparent_55%)]" />
        </div>
      )}
      <div className="pointer-events-none absolute inset-0 rounded-[1.6rem] ring-1 ring-inset ring-white/5" />
    </div>
  </div>
);
