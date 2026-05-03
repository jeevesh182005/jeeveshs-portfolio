import { motion } from 'framer-motion';
import FadeIn from './FadeIn.jsx';
import SectionLabel from './SectionLabel.jsx';
import { skills } from '../data/portfolio.js';

export default function Skills() {
  return (
    <section className="section-padding px-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <FadeIn className="max-w-3xl">
          <SectionLabel>Stack</SectionLabel>
          <h2 className="mt-6 text-balance text-4xl font-black tracking-[-0.06em] text-slate-950 sm:text-5xl lg:text-6xl">
            Design sense, frontend engineering, and business flow thinking.
          </h2>
        </FadeIn>
        <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {skills.map((group, index) => (
            <FadeIn key={group.group} delay={index * 0.06}>
              <motion.div whileHover={{ y: -6 }} className="h-full rounded-[2rem] border border-slate-200/80 bg-white/72 p-6 shadow-soft backdrop-blur-2xl">
                <p className="font-mono-brand text-[11px] font-bold uppercase tracking-[0.22em] text-slate-400">0{index + 1}</p>
                <h3 className="mt-4 text-xl font-black tracking-[-0.04em] text-slate-950">{group.group}</h3>
                <div className="mt-5 flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <span key={item} className="rounded-full border border-slate-200 bg-white px-3 py-1.5 text-xs font-bold text-slate-600 shadow-sm">
                      {item}
                    </span>
                  ))}
                </div>
              </motion.div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
