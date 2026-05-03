import { motion } from 'framer-motion';
import { ArrowUpRight, AppWindow, Database, Globe2, Megaphone, PenTool, RefreshCcw } from 'lucide-react';
import FadeIn from './FadeIn.jsx';
import SectionLabel from './SectionLabel.jsx';
import { services } from '../data/portfolio.js';

const icons = [Globe2, PenTool, Megaphone, Database, AppWindow, RefreshCcw];

export default function Services() {
  return (
    <section id="services" className="section-padding px-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:items-end">
          <FadeIn>
            <SectionLabel>Services</SectionLabel>
            <h2 className="mt-6 text-balance text-4xl font-black tracking-[-0.06em] text-slate-950 sm:text-5xl lg:text-6xl">
              Not just pages. Complete digital systems for business growth.
            </h2>
          </FadeIn>
          <FadeIn delay={0.08}>
            <p className="max-w-3xl text-lg font-semibold leading-8 text-slate-600">
              From a single landing page to a full website, social media handling, CRM, app or PWA — I build the right digital setup based on what the business needs next.
            </p>
          </FadeIn>
        </div>

        <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {services.map((service, index) => {
            const Icon = icons[index] || Globe2;
            return (
              <FadeIn key={service.title} delay={index * 0.055}>
                <motion.article
                  whileHover={{ y: -8, rotateX: 2, rotateY: index % 2 ? -2 : 2 }}
                  transition={{ type: 'spring', stiffness: 280, damping: 22 }}
                  className="scroll-card animated-border h-full rounded-[2rem] border border-slate-200/80 bg-white/72 p-6 shadow-soft backdrop-blur-2xl"
                >
                  <div className="flex items-start justify-between gap-4">
                    <div className="grid h-12 w-12 place-items-center rounded-2xl bg-slate-950 text-white shadow-soft">
                      <Icon size={22} />
                    </div>
                    <span className="rounded-full bg-slate-100 px-3 py-1 text-[11px] font-black uppercase tracking-[0.16em] text-slate-500">{service.label}</span>
                  </div>
                  <h3 className="mt-6 text-2xl font-black tracking-[-0.05em] text-slate-950">{service.title}</h3>
                  <p className="mt-3 text-sm font-semibold leading-7 text-slate-600">{service.description}</p>
                  <div className="mt-5 grid gap-2">
                    {service.deliverables.map((item) => (
                      <div key={item} className="flex items-center gap-2 text-sm font-bold text-slate-700">
                        <span className="h-1.5 w-1.5 rounded-full bg-amber-500" /> {item}
                      </div>
                    ))}
                  </div>
                  <a href="#contact" className="mt-6 inline-flex items-center gap-2 text-sm font-black text-slate-950">
                    Discuss this <ArrowUpRight size={16} />
                  </a>
                </motion.article>
              </FadeIn>
            );
          })}
        </div>
      </div>
    </section>
  );
}
