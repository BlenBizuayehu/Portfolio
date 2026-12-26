import React, { useEffect, useRef, useState } from 'react';
import cert1 from '../assets/certificates/cert1.jpg';
import cert2 from '../assets/certificates/cert2.jpg';
import cert3 from '../assets/certificates/cert3.png';
import { PROFILE } from '../data/portfolio';
import { Portrait, Reveal, SectionHeading } from './ui';

const CERTIFICATES = [
  { title: 'MERN Stack Development', issuer: 'Qemer Software Technologies PLC', src: cert2 },
  { title: 'Fundamentals of AI', issuer: 'Udacity', src: cert3 },
  { title: 'Introduction to Coding', issuer: 'SheCodes', src: cert1 },
];

const PRINCIPLES = [
  ['Enforce it on the server', 'Permissions, demo limits and validation live in the backend. Hiding a button is not security.'],
  ['Make the data agree', 'Stock, money and records should add up everywhere they appear, so every write goes through one path.'],
  ['Design for the person using it', 'Clear hierarchy, honest states and layouts that are designed for phones, not squeezed onto them.'],
];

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
        <SectionHeading number="04" label="About" title={<>The person<br /><span className="italic text-bone-2">behind the code.</span></>} />

        <div className="grid gap-14 lg:grid-cols-12">
          <Reveal className="mx-auto w-full max-w-sm lg:col-span-4 lg:mx-0">
            <Portrait size="md" />
          </Reveal>

          <Reveal delay={120} className="lg:col-span-8">
            <p className="font-display text-3xl leading-snug text-bone sm:text-4xl">
              I’m {PROFILE.name.split(' ')[0]}, a full-stack developer who likes the whole journey: the interface someone touches, the API behind it and the data underneath.
            </p>
            <div className="mt-8 grid gap-6 text-[15px] leading-relaxed text-bone-2 md:grid-cols-2">
              <p>
                I build with React on the front end and Node.js, Express and Django on the back end, with MongoDB and PostgreSQL for data. Most of my recent work has been on systems people run their day on: inventory and sales, hotel operations and healthcare.
              </p>
              <p>
                At Adadiko I work in a team on AdadiHealth, a healthcare platform, where I’ve focused on roles and permissions, nursing workflows and tests. On my own projects I take things end to end, from the first screen to deployment and production fixes.
              </p>
            </div>

            <ul className="mt-12 grid gap-px overflow-hidden rounded-2xl border border-ink-line bg-ink-line md:grid-cols-3">
              {PRINCIPLES.map(([t, d], i) => (
                <li key={t} className="bg-ink p-6">
                  <span className="font-mono text-[11px] text-signal">0{i + 1}</span>
                  <h3 className="mt-3 text-[15px] font-medium text-bone">{t}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-bone-3">{d}</p>
                </li>
              ))}
            </ul>

            <h3 className="eyebrow mt-14">Learning &amp; certificates</h3>
            <ul className="mt-5 divide-y divide-ink-line border-y border-ink-line">
              {CERTIFICATES.map((c, i) => (
                <li key={c.title}>
                  <button type="button" onClick={() => setOpen(i)} className="group flex w-full items-center gap-5 py-4 text-left">
                    <img src={c.src} alt="" loading="lazy" className="h-12 w-16 rounded-md object-cover opacity-70 transition group-hover:opacity-100" />
                    <span className="flex-1">
                      <span className="block text-[15px] text-bone">{c.title}</span>
                      <span className="block text-sm text-bone-3">{c.issuer}</span>
                    </span>
                    <span className="font-mono text-[11px] text-bone-3 transition group-hover:text-signal">View</span>
                  </button>
                </li>
              ))}
            </ul>
          </Reveal>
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
