import { motion } from 'framer-motion';
import { ArrowRight, Check, Sparkles, Star } from 'lucide-react';
import FadeIn from './FadeIn.jsx';
import SectionLabel from './SectionLabel.jsx';
import { GOOGLE_FORM_LINK, pricing } from '../data/portfolio.js';

export default function Pricing() {
  return (
    <section id="pricing" className="section-padding px-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-end">
          <FadeIn>
            <SectionLabel>Pricing</SectionLabel>
            <h2 className="font-display mt-6 text-balance text-4xl font-bold tracking-[-0.06em] text-slate-950 sm:text-5xl lg:text-6xl">
              Clear starting prices. Custom systems when the scope grows.
            </h2>
          </FadeIn>
          <FadeIn delay={0.08} className="luxury-panel rounded-[2rem] border border-slate-200/80 p-6 shadow-soft backdrop-blur-2xl">
            <p className="text-base font-semibold leading-7 text-slate-600">
              These plans are made for business owners who want to start clean. For CRM, apps, social media handling, dashboards, and advanced workflows, I will quote based on exact requirements.
            </p>
          </FadeIn>
        </div>

        <div className="mt-12 grid gap-5 lg:grid-cols-3">
          {pricing.map((plan, index) => (
            <FadeIn key={plan.name} delay={index * 0.07}>
              <motion.article
                whileHover={{ y: -12, scale: plan.highlighted ? 1.025 : 1.012 }}
                transition={{ type: 'spring', stiffness: 280, damping: 22 }}
                className={`ultra-card relative h-full overflow-hidden rounded-[2.25rem] border p-6 backdrop-blur-2xl ${plan.highlighted ? 'border-slate-950 bg-slate-950 text-white shadow-[0_36px_110px_rgba(15,23,42,.28)] lg:-mt-5' : 'border-slate-200/80 bg-white/76 text-slate-950 shadow-soft'}`}
              >
                <motion.div
                  aria-hidden="true"
                  className={`absolute -right-20 -top-20 h-56 w-56 rounded-full blur-3xl ${plan.highlighted ? 'bg-amber-300/24' : 'bg-amber-300/20'}`}
                  animate={{ scale: [1, 1.12, 1], opacity: [0.55, 0.95, 0.55] }}
                  transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut', delay: index * 0.25 }}
                />
                {plan.highlighted ? (
                  <div className="absolute right-5 top-5 inline-flex items-center gap-1 rounded-full bg-white px-3 py-1 text-xs font-extrabold uppercase tracking-[0.16em] text-slate-950 shadow-soft">
                    <Sparkles size={13} /> Best start
                  </div>
                ) : null}
                <div className="relative z-10">
                  <p className={`font-mono-brand text-[11px] font-bold uppercase tracking-[0.22em] ${plan.highlighted ? 'text-white/52' : 'text-slate-400'}`}>{plan.eyebrow}</p>
                  <h3 className="font-display mt-4 text-3xl font-bold tracking-[-0.05em]">{plan.name}</h3>
                  <p className={`mt-3 text-sm font-semibold leading-7 ${plan.highlighted ? 'text-white/66' : 'text-slate-600'}`}>{plan.description}</p>
                  <div className="mt-7 flex items-end gap-3">
                    <span className="font-display text-5xl font-bold tracking-[-0.07em]">{plan.price}</span>
                    <span className={`pb-2 text-sm font-extrabold ${plan.highlighted ? 'text-white/50' : 'text-slate-400'}`}>{plan.note}</span>
                  </div>
                  <div className="mt-7 grid gap-3">
                    {plan.features.map((feature) => (
                      <motion.div
                        key={feature}
                        whileHover={{ x: 5 }}
                        className={`flex items-center gap-3 rounded-2xl px-3 py-2 text-sm font-bold ${plan.highlighted ? 'bg-white/10 text-white/82' : 'bg-slate-50 text-slate-700'}`}
                      >
                        <span className={`grid h-5 w-5 shrink-0 place-items-center rounded-full ${plan.highlighted ? 'bg-white text-slate-950' : 'bg-emerald-100 text-emerald-700'}`}>
                          <Check size={13} />
                        </span>
                        {feature}
                      </motion.div>
                    ))}
                  </div>
                  <a href={GOOGLE_FORM_LINK} target="_blank" rel="noreferrer" className={`mt-8 inline-flex w-full items-center justify-center gap-2 rounded-full px-5 py-4 text-sm font-extrabold transition hover:-translate-y-0.5 focus-ring ${plan.highlighted ? 'bg-white text-slate-950' : 'bg-slate-950 text-white'}`}>
                    {plan.cta} <ArrowRight size={17} />
                  </a>
                  {plan.highlighted ? (
                    <div className="mt-5 flex items-center justify-center gap-1 text-xs font-bold text-white/55">
                      <Star size={14} fill="currentColor" /> Recommended for local businesses
                    </div>
                  ) : null}
                </div>
              </motion.article>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
