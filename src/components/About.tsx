import React, { useEffect, useRef, useState } from 'react';
import cert1 from '../assets/certificates/cert1.jpg';
import cert2 from '../assets/certificates/cert2.jpg';
import cert3 from '../assets/certificates/cert3.png';
import { PROFILE } from '../data/portfolio';
import { Portrait, Reveal, SectionHeading } from './ui';
import { CountUp, spotlight } from './motion';

const CERTIFICATES = [
  { title: 'MERN Stack Development', issuer: 'Qemer Software Technologies', src: cert2 },
  { title: 'Fundamentals of AI', issuer: 'Udacity', src: cert3 },
  { title: 'Introduction to Coding', issuer: 'SheCodes', src: cert1 },
];

const EDUCATION = [
  { value: 3.93, decimals: 2, prefix: '', label: 'CGPA' },
  { value: 1, decimals: 0, prefix: '#', label: 'Female scorer in my department' },
  { value: 2018, from: 2010, decimals: 0, prefix: '', label: 'Graduated (E.C.)' },
];

const HOBBIES = [
  { title: 'Music', line: 'Always something playing while I code.', glyph: '♪' },
  { title: 'Dancing', line: 'My favourite way to reset after a long debug.', glyph: '✦' },
  { title: 'Reading', line: 'A book on the go, usually more than one.', glyph: '❡' },
  { title: 'Movies', line: 'A certified movie fanatic. Ask me for a recommendation.', glyph: '▶' },
];

const CARES = ['Security that lives on the server', 'Numbers that always add up', 'Screens that feel easy'];

const About: React.FC = () => {
  const [open, setOpen] = useState<number | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const d = dialog.current;
    if (!d) return;
    if (open !== null && !d.open) d.showModal();
    if (open === null && d.open) d.close();
  }, [open]);

  return (
    <section id="about" className="relative border-t border-ink-line py-24 md:py-36">
      <div className="page">
        <SectionHeading number="04" label="About" title={<>Hi, I’m Blen.<br /><span className="italic text-bone-2">Nice to meet you.</span></>} />

        <div className="grid gap-14 lg:grid-cols-12 lg:gap-16">
          <Reveal className="mx-auto w-full max-w-sm lg:col-span-5 lg:mx-0 lg:max-w-none">
            <Portrait size="md" />
            <p className="mt-6 flex items-center justify-between font-mono text-[11px] text-bone-3">
              <span>{PROFILE.name}</span><span>{PROFILE.role}</span>
            </p>
          </Reveal>

          <div className="lg:col-span-7">
            <Reveal delay={100}>
              <p className="font-display text-3xl leading-snug text-bone sm:text-[2.6rem] sm:leading-[1.15]">
                I love building things people actually use, and making sure they hold up when they do.
              </p>
              <p className="mt-6 max-w-xl text-[15px] leading-relaxed text-bone-2">
                By day I’m on the team at Adadiko building healthcare software. The rest of the time I’m usually shipping one of my own projects, from the first screen to the last deploy, with music playing and a movie lined up for later.
              </p>
              <p className="eyebrow mt-8 mb-3">Things I care about</p>
              <ul className="flex flex-wrap gap-2">
                {CARES.map((c) => <li key={c} className="chip">{c}</li>)}
              </ul>
            </Reveal>

            <Reveal delay={180} className="mt-12">
              <h3 className="eyebrow mb-4">Education</h3>
              <div className="grid grid-cols-3 gap-px overflow-hidden rounded-2xl border border-ink-line bg-ink-line">
                {EDUCATION.map((e) => (
                  <div key={e.label} className="group bg-ink p-5 transition-colors hover:bg-ink-2 sm:p-7">
                    <p className="font-display text-4xl text-bone transition-colors group-hover:text-signal sm:text-6xl"><CountUp value={e.value} from={'from' in e ? e.from : 0} decimals={e.decimals} prefix={e.prefix} duration={1300} /></p>
                    <p className="mt-2 text-xs text-bone-3 sm:text-sm">{e.label}</p>
                  </div>
                ))}
              </div>
              <p className="mt-3 text-sm text-bone-3">Software Engineering at Bahir Dar University. I graduated in 2018 E.C. as the top-scoring female student in my department.</p>
            </Reveal>

            <Reveal delay={240} className="mt-12">
              <h3 className="eyebrow mb-4">Off the clock</h3>
              <ul className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                {HOBBIES.map((h) => (
                  <li key={h.title} tabIndex={0} onPointerMove={spotlight} className="spotlight group relative overflow-hidden rounded-2xl border border-ink-line p-5 outline-none transition duration-500 hover:-translate-y-1 hover:border-signal/60 focus-visible:border-signal">
                    <span className="block font-display text-4xl text-bone-3 transition duration-500 group-hover:rotate-[-8deg] group-hover:scale-110 group-hover:text-signal group-focus-visible:text-signal" aria-hidden="true">{h.glyph}</span>
                    <span className="mt-6 block text-[15px] font-medium text-bone">{h.title}</span>
                    <span className="mt-1 block text-xs leading-relaxed text-bone-3">{h.line}</span>
                  </li>
                ))}
              </ul>
            </Reveal>

            <Reveal delay={300} className="mt-12">
              <h3 className="eyebrow mb-4">Certificates</h3>
              <ul className="grid grid-cols-3 gap-3">
                {CERTIFICATES.map((c, i) => (
                  <li key={c.title}>
                    <button type="button" onClick={() => setOpen(i)} className="group block w-full text-left" aria-label={`View certificate: ${c.title}, ${c.issuer}`}>
                      <span className="block overflow-hidden rounded-xl border border-ink-line">
                        <img src={c.src} alt="" loading="lazy" className="aspect-[4/3] w-full object-cover opacity-70 transition duration-500 group-hover:scale-105 group-hover:opacity-100" />
                      </span>
                      <span className="mt-2 block text-[13px] leading-snug text-bone">{c.title}</span>
                      <span className="block text-xs text-bone-3">{c.issuer}</span>
                    </button>
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </div>
      </div>

      <dialog
        ref={dialog}
        onClose={() => setOpen(null)}
        onClick={(e) => { if (e.target === dialog.current) setOpen(null); }}
        className="max-h-[90vh] w-[min(92vw,900px)] rounded-2xl border border-ink-line bg-ink-2 p-0 text-bone backdrop:bg-black/80 backdrop:backdrop-blur-sm"
      >
        {open !== null && (
          <div>
            <div className="flex items-center justify-between border-b border-ink-line px-5 py-3">
              <p className="text-sm">{CERTIFICATES[open].title} · <span className="text-bone-3">{CERTIFICATES[open].issuer}</span></p>
              <button type="button" onClick={() => setOpen(null)} className="rounded-full px-3 py-1 text-sm text-bone-2 hover:text-bone" aria-label="Close certificate">Close</button>
            </div>
            <img src={CERTIFICATES[open].src} alt={`${CERTIFICATES[open].title} certificate`} className="max-h-[78vh] w-full object-contain" />
          </div>
        )}
      </dialog>
    </section>
  );
};

export default About;
