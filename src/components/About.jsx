import { ArrowUpRight, BadgeCheck, Rocket, Target } from 'lucide-react';
import FadeIn from './FadeIn.jsx';
import SectionLabel from './SectionLabel.jsx';
import { personal } from '../data/portfolio.js';

const cards = [
  { icon: Target, title: 'Conversion-led structure', text: 'Every section has a job: explain, build trust, and move visitors toward enquiry.' },
  { icon: Rocket, title: 'Sleek modern build', text: 'React, Tailwind, reusable components, clean motion, fast pages, and responsive UI.' },
  { icon: BadgeCheck, title: 'Business-first thinking', text: 'I design for owners who need credibility, WhatsApp leads, forms, SEO basics, and long-term growth.' },
];

export default function About() {
  return (
    <section id="about" className="section-padding px-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-8 lg:grid-cols-[0.86fr_1.14fr] lg:items-end">
          <FadeIn>
            <SectionLabel>About</SectionLabel>
            <h2 className="mt-6 text-balance text-4xl font-black tracking-[-0.06em] text-slate-950 sm:text-5xl lg:text-6xl">
              I build websites and systems that feel polished, practical, and business-ready.
            </h2>
          </FadeIn>

          <FadeIn delay={0.08} className="rounded-[2rem] border border-slate-200/80 bg-white/72 p-6 shadow-soft backdrop-blur-2xl sm:p-8">
            <p className="text-lg font-semibold leading-8 text-slate-600">
              I’m {personal.name}, a web designer and React developer from Tiruvallur. I create websites, CRM-style flows, apps, PWAs and digital assets for businesses that want to look serious online.
            </p>
            <p className="mt-5 text-lg font-semibold leading-8 text-slate-600">
              My work combines visual taste, frontend development, copy structure, mobile UX, speed, WhatsApp enquiry flow, and a clear launch plan.
            </p>
            <a href="#work" className="mt-7 inline-flex items-center gap-2 rounded-full text-sm font-black uppercase tracking-[0.18em] text-slate-950 focus-ring">
              See selected projects <ArrowUpRight size={17} />
            </a>
          </FadeIn>
        </div>

        <div className="mt-10 grid gap-4 md:grid-cols-3">
          {cards.map((card, index) => {
            const Icon = card.icon;
            return (
              <FadeIn key={card.title} delay={index * 0.06} className="group rounded-[2rem] border border-slate-200/80 bg-white/72 p-6 shadow-soft backdrop-blur-2xl transition duration-300 hover:-translate-y-1 hover:shadow-crisp">
                <div className="grid h-12 w-12 place-items-center rounded-2xl bg-slate-950 text-white shadow-soft transition group-hover:rotate-6">
                  <Icon size={22} />
                </div>
                <h3 className="mt-5 text-xl font-black tracking-[-0.04em] text-slate-950">{card.title}</h3>
                <p className="mt-3 text-sm font-semibold leading-7 text-slate-600">{card.text}</p>
              </FadeIn>
            );
          })}
        </div>
      </div>
    </section>
  );
}
