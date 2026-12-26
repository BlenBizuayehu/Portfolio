import React, { useState } from 'react';
import { FORMSPREE_ENDPOINT } from '../config';
import { PROFILE } from '../data/portfolio';
import { ArrowUpRight, GithubIcon, LinkedinIcon, Reveal, TelegramIcon } from './ui';
import { Magnetic } from './motion';

type FormStatus = 'idle' | 'submitting' | 'success' | 'error';

const CHANNELS = [
  { label: 'LinkedIn', handle: 'Blen Bizuayehu', href: PROFILE.links.linkedin, Icon: LinkedinIcon },
  { label: 'GitHub', handle: '@BlenBizuayehu', href: PROFILE.links.github, Icon: GithubIcon },
  { label: 'Telegram', handle: '@blen_2213', href: PROFILE.links.telegram, Icon: TelegramIcon },
];

const field =
  'peer w-full border-b border-ink-line bg-transparent pb-3 pt-6 text-[15px] text-bone outline-none transition placeholder:text-transparent focus:border-signal disabled:opacity-60';
const floating =
  'pointer-events-none absolute left-0 top-6 text-[15px] text-bone-3 transition-all peer-focus:top-0 peer-focus:text-[11px] peer-focus:text-signal peer-[:not(:placeholder-shown)]:top-0 peer-[:not(:placeholder-shown)]:text-[11px]';

const Contact: React.FC = () => {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState<FormStatus>('idle');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    if (status === 'success' || status === 'error') setStatus('idle');
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('submitting');
    try {
      const response = await fetch(FORMSPREE_ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(formData),
      });
      if (!response.ok) throw new Error('Submission failed');
      setFormData({ name: '', email: '', message: '' });
      setStatus('success');
    } catch {
      setStatus('error');
    }
  };

  const busy = status === 'submitting';

  return (
    <section id="contact" className="relative overflow-hidden border-t border-ink-line py-24 md:py-36">
      <div className="pointer-events-none absolute -bottom-40 left-1/2 h-[520px] w-[900px] -translate-x-1/2 rounded-full bg-signal/[0.06] blur-[140px]" aria-hidden="true" />
      <div className="page relative">
        <Reveal>
          <p className="eyebrow mb-6"><span className="text-signal">05</span><span className="mx-3 opacity-40">/</span>Contact</p>
          <h2 className="wipe font-display text-[3.2rem] leading-[0.95] tracking-[-0.02em] text-bone sm:text-7xl md:text-8xl lg:text-[9rem]">
            Let’s build<br /><span className="italic text-signal">something good.</span>
          </h2>
        </Reveal>

        <div className="mt-16 grid gap-16 lg:mt-24 lg:grid-cols-12">
          <Reveal className="lg:col-span-5">
            <p className="max-w-sm text-[15px] leading-relaxed text-bone-2">
              Hiring for a full-stack or frontend role, or have a product that needs building? Send a message or reach me directly.
            </p>
            <ul className="mt-10 border-t border-ink-line">
              {CHANNELS.map(({ label, handle, href, Icon }) => (
                <li key={label}>
                  <a href={href} target="_blank" rel="noopener noreferrer" className="group flex items-center gap-4 border-b border-ink-line py-5 transition hover:pl-2">
                    <Icon className="h-5 w-5 text-bone-3 transition group-hover:text-signal" />
                    <span className="flex-1">
                      <span className="block text-[15px] text-bone">{label}</span>
                      <span className="block font-mono text-[11px] text-bone-3">{handle}</span>
                    </span>
                    <ArrowUpRight className="h-5 w-5 text-bone-3 transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-signal" />
                  </a>
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={120} className="lg:col-span-7">
            <form onSubmit={handleSubmit} className="rounded-3xl border border-ink-line bg-ink-2/70 p-7 backdrop-blur sm:p-10" noValidate={false}>
              <div className="grid gap-8 sm:grid-cols-2">
                <label className="relative block">
                  <input type="text" name="name" placeholder="Your name" value={formData.name} onChange={handleChange} required disabled={busy} autoComplete="name" className={field} />
                  <span className={floating}>Your name</span>
                </label>
                <label className="relative block">
                  <input type="email" name="email" placeholder="Email" value={formData.email} onChange={handleChange} required disabled={busy} autoComplete="email" className={field} />
                  <span className={floating}>Email</span>
                </label>
              </div>
              <label className="relative mt-8 block">
                <textarea name="message" placeholder="Message" rows={5} value={formData.message} onChange={handleChange} required disabled={busy} className={`${field} resize-none`} />
                <span className={floating}>What are you working on?</span>
              </label>

              <div className="mt-10 flex flex-wrap items-center justify-between gap-4">
                <p role="status" aria-live="polite" className="text-sm">
                  {status === 'success' && <span className="text-signal">Thanks, your message is on its way. I’ll get back to you soon.</span>}
                  {status === 'error' && <span className="text-[#ff8a7a]">Something went wrong. Please try again or reach me on LinkedIn.</span>}
                </p>
                <Magnetic strength={0.2}>
                  <button type="submit" disabled={busy} className="btn-primary disabled:cursor-not-allowed disabled:opacity-60 disabled:hover:translate-y-0">
                    {busy ? 'Sending…' : 'Send message'} {!busy && <ArrowUpRight className="h-4 w-4" />}
                  </button>
                </Magnetic>
              </div>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
};

export default Contact;
