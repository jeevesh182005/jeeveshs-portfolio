import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, ExternalLink } from 'lucide-react';
import FadeIn from './FadeIn.jsx';
import SectionLabel from './SectionLabel.jsx';
import { projects } from '../data/portfolio.js';

const filters = ['All', ...Array.from(new Set(projects.map((project) => project.category)))];

export default function Projects() {
  const [active, setActive] = useState('All');
  const filtered = active === 'All' ? projects : projects.filter((project) => project.category === active);

  return (
    <section id="work" className="section-padding px-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <FadeIn>
            <SectionLabel>Portfolio</SectionLabel>
            <h2 className="font-display mt-6 max-w-3xl text-balance text-4xl font-bold tracking-[-0.06em] text-slate-950 sm:text-5xl lg:text-6xl">
              Selected work with real business use-cases.
            </h2>
          </FadeIn>
          <FadeIn delay={0.08} className="flex flex-wrap gap-2">
            {filters.map((filter) => (
              <button
                key={filter}
                type="button"
                onClick={() => setActive(filter)}
                className={`rounded-full border px-4 py-2 text-sm font-extrabold transition focus-ring ${active === filter ? 'border-slate-950 bg-slate-950 text-white shadow-soft' : 'border-slate-200 bg-white/72 text-slate-500 hover:-translate-y-0.5 hover:text-slate-950 hover:shadow-soft'}`}
              >
                {filter}
              </button>
            ))}
          </FadeIn>
        </div>

        <div className="mt-12 grid gap-6 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {filtered.map((project, index) => (
              <motion.article
                layout
                key={project.name}
                initial={{ opacity: 0, y: 34, filter: 'blur(12px)' }}
                animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                exit={{ opacity: 0, y: 16, filter: 'blur(8px)' }}
                whileHover={{ y: -12 }}
                transition={{ duration: 0.62, delay: index * 0.05, ease: [0.22, 1, 0.36, 1] }}
                className="project-card-glow group relative overflow-hidden rounded-[2.2rem] border border-slate-200/80 bg-white/76 p-3 shadow-soft backdrop-blur-2xl"
              >
                <a href={project.live} target="_blank" rel="noreferrer" className="block overflow-hidden rounded-[1.6rem] bg-slate-100 focus-ring">
                  <motion.img
                    src={project.image}
                    alt={`${project.name} website screenshot`}
                    className="h-64 w-full object-cover transition duration-700 group-hover:scale-110"
                    whileHover={{ scale: 1.04 }}
                  />
                </a>
                <div className="p-4">
                  <div className="flex items-center justify-between gap-4">
                    <span className="rounded-full bg-slate-100 px-3 py-1 text-[11px] font-extrabold uppercase tracking-[0.16em] text-slate-500">{project.category}</span>
                    <a href={project.live} target="_blank" rel="noreferrer" aria-label={`Open ${project.name}`} className="grid h-10 w-10 place-items-center rounded-full bg-slate-950 text-white transition group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:rotate-6">
                      <ExternalLink size={17} />
                    </a>
                  </div>
                  <h3 className="font-display mt-5 text-2xl font-bold tracking-[-0.05em] text-slate-950">{project.name}</h3>
                  <p className="mt-3 text-sm font-semibold leading-7 text-slate-600">{project.description}</p>
                  <div className="mt-5 flex flex-wrap gap-2">
                    {project.tech.map((tech) => (
                      <span key={tech} className="rounded-full border border-slate-200 bg-white px-3 py-1.5 text-xs font-bold text-slate-500 transition group-hover:border-amber-200 group-hover:text-slate-700">{tech}</span>
                    ))}
                  </div>
                  <div className="mt-5 rounded-2xl bg-slate-50 p-4 text-sm font-bold leading-6 text-slate-700 transition group-hover:bg-amber-50/70">
                    {project.result}
                  </div>
                  <a href={project.live} target="_blank" rel="noreferrer" className="mt-5 inline-flex items-center gap-2 text-sm font-extrabold text-slate-950">
                    View live project <ArrowUpRight size={16} className="transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </a>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
