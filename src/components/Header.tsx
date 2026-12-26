import React, { useEffect, useState } from 'react';
import { PROFILE } from '../data/portfolio';

const NAV = [
  { id: 'work', label: 'Work' },
  { id: 'company', label: 'Company' },
  { id: 'skills', label: 'Skills' },
  { id: 'about', label: 'About' },
  { id: 'contact', label: 'Contact' },
];

const Header: React.FC = () => {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [progress, setProgress] = useState(0);
  const [active, setActive] = useState('');

  useEffect(() => {
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setScrolled(window.scrollY > 12);
      setProgress(max > 0 ? window.scrollY / max : 0);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (typeof IntersectionObserver === 'undefined') return;
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => { if (e.isIntersecting) setActive(e.target.id); });
    }, { rootMargin: '-45% 0px -50% 0px' });
    NAV.forEach(({ id }) => { const el = document.getElementById(id); if (el) io.observe(el); });
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') setOpen(false); };
    window.addEventListener('keydown', onKey);
    return () => { document.body.style.overflow = ''; window.removeEventListener('keydown', onKey); };
  }, [open]);

  return (
    <header className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${scrolled || open ? 'border-b border-ink-line/80 bg-ink/80 backdrop-blur-xl' : 'border-b border-transparent'}`}>
      <div className="page relative z-50 flex h-[68px] items-center justify-between">
        <a href="#top" className="group flex items-center gap-3" aria-label={`${PROFILE.name}, back to top`} onClick={() => setOpen(false)}>
          <span className="grid h-9 w-9 place-items-center rounded-full border border-ink-line font-display text-lg italic text-bone transition group-hover:border-signal group-hover:text-signal">
            {PROFILE.initials}
          </span>
          <span className="text-sm font-medium tracking-tight text-bone">{PROFILE.name}</span>
        </a>

        <nav aria-label="Main" className="hidden items-center gap-1 rounded-full border border-ink-line bg-ink-2/60 p-1 md:flex">
          {NAV.map(({ id, label }) => (
            <a
              key={id}
              href={`#${id}`}
              aria-current={active === id ? 'true' : undefined}
              className={`rounded-full px-4 py-1.5 text-[13px] transition ${active === id ? 'bg-bone text-ink' : 'text-bone-2 hover:text-bone'}`}
            >
              {label}
            </a>
          ))}
        </nav>

        <a href="#contact" className="hidden items-center gap-2 text-[13px] text-bone-2 transition hover:text-signal md:inline-flex">
          <span className="relative flex h-2 w-2"><span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-signal opacity-60 motion-reduce:animate-none" /><span className="relative inline-flex h-2 w-2 rounded-full bg-signal" /></span>
          Let’s talk
        </a>

        <button
          type="button"
          className="grid h-10 w-10 place-items-center rounded-full border border-ink-line md:hidden"
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen((o) => !o)}
        >
          <span className="relative block h-3 w-4" aria-hidden="true">
            <span className={`absolute left-0 h-px w-4 bg-bone transition ${open ? 'top-1.5 rotate-45' : 'top-0.5'}`} />
            <span className={`absolute left-0 h-px w-4 bg-bone transition ${open ? 'top-1.5 -rotate-45' : 'top-2.5'}`} />
          </span>
        </button>
      </div>

      <div className="absolute inset-x-0 bottom-0 h-px origin-left bg-signal/70" style={{ transform: `scaleX(${progress})` }} aria-hidden="true" />

      <div
        id="mobile-menu"
        className={`fixed inset-0 z-40 flex h-[100dvh] flex-col bg-ink px-6 pt-28 transition-opacity duration-500 md:hidden ${open ? 'visible opacity-100' : 'invisible opacity-0'}`}
      >
        <nav aria-label="Mobile" className="flex flex-col">
          {NAV.map(({ id, label }, i) => (
            <a
              key={id}
              href={`#${id}`}
              onClick={() => setOpen(false)}
              className="flex items-baseline justify-between border-b border-ink-line py-5 font-display text-5xl text-bone"
              style={{ transition: 'transform .6s cubic-bezier(.2,.7,.2,1), opacity .6s', transitionDelay: `${open ? 80 + i * 50 : 0}ms`, transform: open ? 'none' : 'translateY(20px)', opacity: open ? 1 : 0 }}
            >
              {label}
              <span className="font-mono text-xs text-bone-3">0{i + 1}</span>
            </a>
          ))}
        </nav>
        <p className="mt-auto pb-10 text-sm text-bone-3">{PROFILE.role}</p>
      </div>
    </header>
  );
};

export default Header;
