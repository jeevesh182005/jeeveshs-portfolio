import { ArrowUpRight, Mail, MessageCircle } from 'lucide-react';
import { GOOGLE_FORM_LINK, navItems, personal } from '../data/portfolio.js';

export default function Footer() {
  return (
    <footer className="px-4 pb-8 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl border-t border-slate-200 pt-8">
        <div className="luxury-panel grid gap-8 rounded-[2rem] border border-slate-200/80 p-6 shadow-soft backdrop-blur-2xl lg:grid-cols-[1.1fr_.9fr] lg:p-8">
          <div>
            <a href="#home" className="inline-flex items-center gap-3 rounded-2xl focus-ring">
              <span className="grid h-12 w-12 place-items-center rounded-full bg-slate-950 text-sm font-extrabold text-white">JS</span>
              <span>
                <span className="font-display block text-xl font-bold text-slate-950">{personal.brand}</span>
                <span className="block text-sm font-bold text-slate-500">Websites • CRM • Apps • Social Media</span>
              </span>
            </a>
            <p className="mt-5 max-w-xl text-sm font-semibold leading-7 text-slate-600">
              Sleek digital work for business owners who want websites and systems that look sharp, load fast, and guide customers toward enquiry.
            </p>
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            <a href={personal.whatsapp} target="_blank" rel="noreferrer" className="rounded-2xl border border-slate-200 bg-white/74 p-4 font-extrabold text-slate-950 transition hover:-translate-y-1 hover:shadow-soft focus-ring">
              <MessageCircle className="mb-3" size={20} /> WhatsApp
            </a>
            <a href={`mailto:${personal.email}`} className="rounded-2xl border border-slate-200 bg-white/74 p-4 font-extrabold text-slate-950 transition hover:-translate-y-1 hover:shadow-soft focus-ring">
              <Mail className="mb-3" size={20} /> Email
            </a>
            <a href={personal.linkedin} target="_blank" rel="noreferrer" className="rounded-2xl border border-slate-200 bg-white/74 p-4 font-extrabold text-slate-950 transition hover:-translate-y-1 hover:shadow-soft focus-ring">
              <span className="mb-3 grid h-5 w-5 place-items-center rounded-md bg-slate-950 text-[10px] font-extrabold text-white">in</span> LinkedIn
            </a>
            <a href={GOOGLE_FORM_LINK} target="_blank" rel="noreferrer" className="rounded-2xl border border-slate-200 bg-white/74 p-4 font-extrabold text-slate-950 transition hover:-translate-y-1 hover:shadow-soft focus-ring">
              <span className="mb-3 grid h-5 w-5 place-items-center rounded-md bg-slate-950 text-[10px] font-extrabold text-white">GF</span> Google Form
            </a>
          </div>
        </div>

        <div className="mt-8 flex flex-col gap-5 pt-2 md:flex-row md:items-center md:justify-between">
          <p className="text-sm font-bold text-slate-500">© 2026 {personal.name}. Built with React + Tailwind.</p>
          <div className="flex flex-wrap gap-4">
            {navItems.map((item) => (
              <a key={item.href} href={item.href} className="rounded-full text-sm font-extrabold text-slate-500 transition hover:text-slate-950 focus-ring">
                {item.label}
              </a>
            ))}
            <a href={GOOGLE_FORM_LINK} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 rounded-full text-sm font-extrabold text-slate-950 focus-ring">
              Inquiry <ArrowUpRight size={14} />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
