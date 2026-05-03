import { Quote, Star } from 'lucide-react';
import FadeIn from './FadeIn.jsx';
import SectionLabel from './SectionLabel.jsx';
import { testimonials } from '../data/portfolio.js';

export default function Testimonials() {
  const single = testimonials.length === 1;

  return (
    <section className="section-padding px-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <FadeIn className="max-w-3xl">
          <SectionLabel>Feedback</SectionLabel>
          <h2 className="font-display mt-6 text-balance text-4xl font-bold tracking-[-0.06em] text-slate-950 sm:text-5xl lg:text-6xl">
            A real client reaction that adds trust.
          </h2>
        </FadeIn>
        <div className={`mt-12 ${single ? 'mx-auto max-w-4xl' : 'grid gap-5 lg:grid-cols-3'}`}>
          {testimonials.map((item, index) => (
            <FadeIn key={item.name} delay={index * 0.06} className="luxury-panel relative rounded-[2rem] border border-slate-200/80 p-6 shadow-soft backdrop-blur-2xl transition hover:-translate-y-1 hover:shadow-crisp sm:p-8">
              <div className="absolute right-6 top-6 rounded-full border border-amber-200 bg-amber-50 px-3 py-1 text-[11px] font-extrabold uppercase tracking-[0.18em] text-amber-700">
                Verified feedback
              </div>
              <Quote className="text-slate-200" size={40} />
              <div className="mt-5 flex gap-1 text-amber-400">
                {Array.from({ length: 5 }).map((_, i) => <Star key={i} size={16} fill="currentColor" />)}
              </div>
              <p className="font-display mt-6 max-w-3xl text-2xl font-semibold leading-10 text-slate-800 sm:text-3xl">“{item.quote}”</p>
              <div className="mt-8 border-t border-slate-200 pt-5">
                <p className="font-extrabold text-slate-950">{item.name}</p>
                <p className="mt-1 text-sm font-bold text-slate-500">{item.role}</p>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
