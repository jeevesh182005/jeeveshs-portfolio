import { motion } from 'framer-motion';
import FadeIn from './FadeIn.jsx';
import SectionLabel from './SectionLabel.jsx';
import { process } from '../data/portfolio.js';

export default function Process() {
  return (
    <section id="process" className="section-padding px-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-8 lg:grid-cols-[0.7fr_1.3fr]">
          <FadeIn className="lg:sticky lg:top-32 lg:self-start">
            <SectionLabel>Process</SectionLabel>
            <h2 className="mt-6 text-balance text-4xl font-black tracking-[-0.06em] text-slate-950 sm:text-5xl lg:text-6xl">
              A clean workflow from idea to launch.
            </h2>
          </FadeIn>
          <div className="grid gap-4">
            {process.map((item, index) => (
              <FadeIn key={item.title} delay={index * 0.06}>
                <motion.div whileHover={{ x: 8 }} className="group grid gap-5 rounded-[2rem] border border-slate-200/80 bg-white/72 p-6 shadow-soft backdrop-blur-2xl sm:grid-cols-[7rem_1fr]">
                  <div className="flex items-center gap-4 sm:block">
                    <span className="font-mono-brand text-5xl font-black tracking-[-0.08em] text-slate-200 transition group-hover:text-amber-400">{item.step}</span>
                  </div>
                  <div>
                    <h3 className="text-2xl font-black tracking-[-0.05em] text-slate-950">{item.title}</h3>
                    <p className="mt-3 text-sm font-semibold leading-7 text-slate-600">{item.text}</p>
                  </div>
                </motion.div>
              </FadeIn>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
