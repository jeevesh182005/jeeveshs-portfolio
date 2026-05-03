import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Menu, MessageCircle, X } from 'lucide-react';
import { navItems, personal } from '../data/portfolio.js';

export default function Header({ activeSection }) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const close = () => setOpen(false);

  return (
    <header className="fixed inset-x-0 top-4 z-50 px-3 sm:px-5">
      <motion.div
        initial={{ opacity: 0, y: -22 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
        className={`mx-auto flex max-w-7xl items-center justify-between rounded-full border px-3 py-2 transition-all duration-300 sm:px-3 ${
          scrolled ? 'border-slate-200/80 bg-white/82 shadow-crisp backdrop-blur-2xl' : 'border-white/80 bg-white/58 shadow-soft backdrop-blur-xl'
        }`}
      >
        <a href="#home" className="group flex items-center gap-3 rounded-full pr-2 focus-ring" aria-label="Go to home">
          <span className="grid h-11 w-11 place-items-center rounded-full bg-slate-950 text-sm font-black text-white shadow-[0_18px_42px_rgba(17,19,24,.23)] transition group-hover:rotate-[-8deg] group-hover:scale-105">
            JS
          </span>
          <span className="hidden leading-tight sm:block">
            <span className="block text-sm font-black tracking-[-0.03em] text-slate-950">{personal.name}</span>
            <span className="block text-[11px] font-bold uppercase tracking-[0.16em] text-slate-400">Digital Studio</span>
          </span>
        </a>

        <nav className="hidden items-center gap-1 lg:flex" aria-label="Primary navigation">
          {navItems.map((item) => {
            const id = item.href.replace('#', '');
            const active = activeSection === id;
            return (
              <a
                key={item.href}
                href={item.href}
                className={`nav-link ${active ? 'is-active text-slate-950' : 'text-slate-500'} relative rounded-full px-4 py-2.5 text-sm font-extrabold transition hover:text-slate-950 focus-ring`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <a
            href={personal.whatsapp}
            target="_blank"
            rel="noreferrer"
            className="hidden items-center gap-2 rounded-full bg-slate-950 px-4 py-3 text-sm font-black text-white shadow-[0_18px_42px_rgba(17,19,24,.24)] transition hover:-translate-y-0.5 hover:shadow-[0_26px_58px_rgba(17,19,24,.30)] md:inline-flex"
          >
            <MessageCircle size={17} /> WhatsApp <ArrowUpRight size={15} />
          </a>
          <button
            type="button"
            className="grid h-11 w-11 place-items-center rounded-full border border-slate-200 bg-white/80 text-slate-950 shadow-soft focus-ring lg:hidden"
            onClick={() => setOpen(true)}
            aria-label="Open menu"
          >
            <Menu size={21} />
          </button>
        </div>
      </motion.div>

      <AnimatePresence>
        {open ? (
          <motion.div className="fixed inset-0 z-[80] lg:hidden" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <button className="absolute inset-0 bg-slate-950/25 backdrop-blur-sm" onClick={close} aria-label="Close menu overlay" />
            <motion.aside
              initial={{ x: '100%', opacity: 0.5 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: '100%', opacity: 0 }}
              transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
              className="absolute right-3 top-3 flex h-[calc(100%-1.5rem)] w-[min(90vw,390px)] flex-col rounded-[2rem] border border-white/80 bg-white/88 p-5 shadow-crisp backdrop-blur-2xl"
            >
              <div className="mb-8 flex items-center justify-between">
                <div>
                  <p className="text-sm font-black text-slate-950">{personal.name}</p>
                  <p className="text-xs font-bold text-slate-500">Websites • Apps • CRM</p>
                </div>
                <button type="button" onClick={close} className="grid h-11 w-11 place-items-center rounded-full bg-slate-100 focus-ring" aria-label="Close menu">
                  <X size={20} />
                </button>
              </div>
              <nav className="grid gap-3" aria-label="Mobile navigation">
                {navItems.map((item, index) => (
                  <motion.a
                    initial={{ opacity: 0, x: 24 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.04 }}
                    key={item.href}
                    href={item.href}
                    onClick={close}
                    className="rounded-3xl border border-slate-200 bg-white/74 px-5 py-4 text-lg font-black text-slate-950 shadow-soft focus-ring"
                  >
                    {item.label}
                  </motion.a>
                ))}
              </nav>
              <a href={personal.whatsapp} target="_blank" rel="noreferrer" className="btn btn-primary mt-auto justify-center">
                <MessageCircle size={18} /> Start on WhatsApp
              </a>
            </motion.aside>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
