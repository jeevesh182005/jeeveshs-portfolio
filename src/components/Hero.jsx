import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowRight, CheckCircle2, Mail, MessageCircle, Sparkles, Zap } from 'lucide-react';
import profilePhoto from '../assets/profile/jeevesh-stage.jpg';
import { GOOGLE_FORM_LINK, heroCapabilities, personal } from '../data/portfolio.js';

function TechMarquee() {
  const items = [...heroCapabilities, ...heroCapabilities];

  return (
    <div className="mt-9 w-full">
      <div className="mb-3 flex items-center justify-center gap-3">
        <span className="h-2 w-2 rounded-full bg-amber-500 shadow-[0_0_0_6px_rgba(245,158,11,.14)]" />
        <p className="font-mono-brand text-[11px] font-bold uppercase tracking-[0.28em] text-slate-400">
          Selected stack & systems
        </p>
      </div>

      <div className="marquee w-full rounded-[1.5rem] border border-slate-200/80 bg-white/72 px-2 py-2 shadow-soft backdrop-blur-2xl">
        <div className="marquee-track">
          {items.map((item, index) => (
            <span
              key={`${item}-${index}`}
              className="tech-pill inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-extrabold text-slate-700 shadow-sm"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-gradient-to-br from-slate-950 to-amber-500" />
              {item}
            </span>
          ))}
        </div>

        <div className="marquee-track" aria-hidden="true">
          {items.map((item, index) => (
            <span
              key={`${item}-copy-${index}`}
              className="tech-pill inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-extrabold text-slate-700 shadow-sm"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-gradient-to-br from-slate-950 to-amber-500" />
              {item}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

export default function Hero() {
  const { scrollY } = useScroll();
  const yPhoto = useTransform(scrollY, [0, 680], [0, 52]);
  const yCard = useTransform(scrollY, [0, 680], [0, -36]);

  return (
    <section id="home" className="relative min-h-screen overflow-hidden px-4 pb-20 pt-32 sm:px-6 lg:px-8 lg:pt-40">
      <motion.div
        aria-hidden="true"
        className="absolute left-1/2 top-28 -z-10 h-[32rem] w-[32rem] -translate-x-1/2 rounded-full bg-[radial-gradient(circle,rgba(250,204,21,.22),transparent_65%)] blur-3xl"
        animate={{ scale: [1, 1.14, 1], opacity: [0.65, 0.95, 0.65] }}
        transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
      />

      <div className="mx-auto max-w-7xl">
        <div className="grid gap-12 lg:grid-cols-[1.04fr_0.96fr] lg:items-center">
          <div className="relative z-10 text-center lg:text-left">
            <motion.div
              initial={{ opacity: 0, y: 20, filter: 'blur(8px)' }}
              animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              className="mx-auto inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white/75 px-3.5 py-2 text-[11px] font-extrabold uppercase tracking-[0.18em] text-slate-500 shadow-soft backdrop-blur-xl lg:mx-0"
            >
              <span className="relative flex h-2.5 w-2.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-500" />
              </span>
              Available for selected projects
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 26, filter: 'blur(10px)' }}
              animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              transition={{ duration: 0.78, ease: [0.22, 1, 0.36, 1], delay: 0.08 }}
              className="font-display mt-7 max-w-5xl text-balance text-[clamp(2.85rem,7.6vw,6.35rem)] font-bold leading-[0.98] tracking-[-0.07em] text-slate-950"
            >
              Websites that make brands look{' '}
              <span className="hero-underline">
                unforgettable
                <svg viewBox="0 0 420 52" fill="none" aria-hidden="true">
                  <path
                    d="M8 34C86 17 165 15 242 28C312 40 359 37 412 22"
                    stroke="#f59e0b"
                    strokeWidth="7"
                    strokeLinecap="round"
                  />
                </svg>
              </span>
              .
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 22, filter: 'blur(8px)' }}
              animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1], delay: 0.18 }}
              className="mx-auto mt-7 max-w-2xl text-pretty text-[1.06rem] font-semibold leading-8 text-slate-600 sm:text-[1.14rem] lg:mx-0"
            >
              I design and build landing pages, complete business websites, CRM flows, apps, PWAs and social media systems that help businesses earn trust and enquiries.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 22, filter: 'blur(8px)' }}
              animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1], delay: 0.28 }}
              className="mt-9 flex flex-col justify-center gap-3 sm:flex-row lg:justify-start"
            >
              <a href={personal.whatsapp} target="_blank" rel="noreferrer" className="btn btn-primary justify-center">
                <MessageCircle size={19} /> Start project on WhatsApp <ArrowRight size={18} />
              </a>
              <a href={GOOGLE_FORM_LINK} target="_blank" rel="noreferrer" className="btn btn-secondary justify-center">
                <Mail size={18} /> Fill inquiry form
              </a>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.36 }}
              className="mx-auto mt-8 grid max-w-xl grid-cols-3 gap-3 lg:mx-0"
            >
              {['Websites', 'CRM', 'Apps'].map((item) => (
                <div
                  key={item}
                  className="ultra-card rounded-2xl border border-slate-200/75 bg-white/70 px-3 py-3 text-center shadow-soft backdrop-blur-xl transition duration-300 hover:-translate-y-1 hover:shadow-crisp"
                >
                  <div className="relative z-10">
                    <CheckCircle2 className="mx-auto text-emerald-500" size={17} />
                    <p className="mt-1 text-sm font-extrabold text-slate-800">{item}</p>
                  </div>
                </div>
              ))}
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 30, filter: 'blur(12px)' }}
            animate={{ opacity: 1, scale: 1, y: 0, filter: 'blur(0px)' }}
            transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1], delay: 0.16 }}
            className="relative mx-auto w-full max-w-[540px]"
          >
            <motion.div
              style={{ y: yCard }}
              className="absolute -left-3 top-12 z-20 hidden rounded-[1.45rem] border border-slate-200 bg-white/82 p-4 shadow-crisp backdrop-blur-2xl sm:block"
            >
              <p className="font-mono-brand text-[10px] font-bold uppercase tracking-[0.22em] text-slate-400">Positioning</p>
              <p className="font-display mt-1 text-[1.55rem] font-bold tracking-[-0.05em] text-slate-950">Local brand → Digital trust</p>
            </motion.div>

            <motion.div
              style={{ y: yCard }}
              className="absolute -right-2 bottom-16 z-20 rounded-[1.45rem] border border-white/80 bg-slate-950 p-4 text-white shadow-crisp sm:-right-8"
            >
              <div className="flex items-center gap-3">
                <span className="grid h-10 w-10 place-items-center rounded-2xl bg-white/10">
                  <Zap size={18} />
                </span>
                <div>
                  <p className="font-mono-brand text-[10px] font-bold uppercase tracking-[0.2em] text-white/50">Build Style</p>
                  <p className="font-extrabold">Sleek + Fast</p>
                </div>
              </div>
            </motion.div>

            <motion.div
              style={{ y: yPhoto }}
              className="relative overflow-hidden rounded-[2.3rem] border border-white/90 bg-white/60 p-3 shadow-[0_44px_120px_rgba(17,19,24,.16)] backdrop-blur-2xl"
            >
              <motion.div
                className="absolute inset-0 z-10 bg-gradient-to-br from-white/35 via-transparent to-amber-100/40"
                animate={{ opacity: [0.5, 0.85, 0.5] }}
                transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
              />

              <div className="relative overflow-hidden rounded-[1.75rem] bg-slate-100">
                <img
                  src={profilePhoto}
                  alt="Jeevesh presenting on stage with a professional microphone setup"
                  className="h-[540px] w-full object-cover object-[50%_18%] sm:h-[650px] lg:h-[700px]"
                />
                <div className="absolute inset-x-0 bottom-0 z-20 bg-gradient-to-t from-slate-950/80 via-slate-950/16 to-transparent p-6 text-white">
                  <p className="font-mono-brand text-xs font-bold uppercase tracking-[0.22em] text-white/68">Founder / Designer / Developer</p>
                  <p className="font-display mt-1 text-3xl font-bold tracking-[-0.05em]">{personal.name}</p>
                </div>
              </div>
            </motion.div>

            <motion.div
              className="absolute -top-6 right-8 z-30 grid h-16 w-16 place-items-center rounded-full border border-slate-200 bg-white text-slate-950 shadow-crisp"
              animate={{ y: [0, -10, 0], rotate: [0, 8, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
            >
              <Sparkles size={24} />
            </motion.div>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 24, filter: 'blur(8px)' }}
          animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          transition={{ duration: 0.75, delay: 0.48, ease: [0.22, 1, 0.36, 1] }}
          className="mt-10 w-full"
        >
          <TechMarquee />
        </motion.div>
      </div>
    </section>
  );
}