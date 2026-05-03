import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Plus } from 'lucide-react';
import FadeIn from './FadeIn.jsx';
import SectionLabel from './SectionLabel.jsx';
import { faqs } from '../data/portfolio.js';

export default function FAQ() {
  const [open, setOpen] = useState(0);
  return (
    <section className="section-padding px-4 sm:px-6 lg:px-8">
      <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-[0.8fr_1.2fr]">
        <FadeIn className="lg:sticky lg:top-32 lg:self-start">
          <SectionLabel>FAQ</SectionLabel>
          <h2 className="mt-6 text-balance text-4xl font-black tracking-[-0.06em] text-slate-950 sm:text-5xl lg:text-6xl">
            Straight answers before we start.
          </h2>
        </FadeIn>
        <div className="grid gap-3">
          {faqs.map((item, index) => (
            <FadeIn key={item.question} delay={index * 0.04}>
              <div className="overflow-hidden rounded-[1.6rem] border border-slate-200/80 bg-white/72 shadow-soft backdrop-blur-2xl">
                <button type="button" onClick={() => setOpen(open === index ? null : index)} className="flex w-full items-center justify-between gap-4 p-5 text-left focus-ring">
                  <span className="text-lg font-black tracking-[-0.03em] text-slate-950">{item.question}</span>
                  <motion.span animate={{ rotate: open === index ? 45 : 0 }} className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-slate-100 text-slate-950">
                    <Plus size={18} />
                  </motion.span>
                </button>
                <AnimatePresence initial={false}>
                  {open === index ? (
                    <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.28 }}>
                      <p className="px-5 pb-5 text-sm font-semibold leading-7 text-slate-600">{item.answer}</p>
                    </motion.div>
                  ) : null}
                </AnimatePresence>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
