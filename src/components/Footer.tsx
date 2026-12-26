import React from 'react';
import { PROFILE } from '../data/portfolio';
import { GithubIcon, LinkedinIcon, TelegramIcon } from './ui';

const Footer: React.FC = () => (
  <footer className="border-t border-ink-line bg-ink-2/40">
    <div className="page py-14">
      <div className="flex flex-col gap-10 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="font-display text-5xl italic text-bone sm:text-6xl">{PROFILE.name}</p>
          <p className="mt-3 text-sm text-bone-3">{PROFILE.role}. Designing, building and shipping web software.</p>
        </div>
        <nav aria-label="Footer" className="flex flex-wrap gap-x-8 gap-y-3 text-sm text-bone-2">
          {['work', 'company', 'skills', 'about', 'contact'].map((id) => (
            <a key={id} href={`#${id}`} className="link-underline capitalize hover:text-bone">{id}</a>
          ))}
        </nav>
      </div>

      <div className="mt-12 flex flex-col-reverse gap-6 border-t border-ink-line pt-6 text-xs text-bone-3 sm:flex-row sm:items-center sm:justify-between">
        <p>© {new Date().getFullYear()} {PROFILE.name}. Designed and built by me with React, TypeScript and Tailwind CSS.</p>
        <div className="flex items-center gap-5">
          <a href={PROFILE.links.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub" className="transition hover:text-signal"><GithubIcon className="h-5 w-5" /></a>
          <a href={PROFILE.links.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="transition hover:text-signal"><LinkedinIcon className="h-5 w-5" /></a>
          <a href={PROFILE.links.telegram} target="_blank" rel="noopener noreferrer" aria-label="Telegram" className="transition hover:text-signal"><TelegramIcon className="h-5 w-5" /></a>
          <a href="#top" className="ml-2 rounded-full border border-ink-line px-3 py-1.5 transition hover:border-signal hover:text-signal">Back to top ↑</a>
        </div>
      </div>
    </div>
  </footer>
);

export default Footer;
