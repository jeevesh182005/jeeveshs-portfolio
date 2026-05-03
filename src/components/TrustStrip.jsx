import { motion } from 'framer-motion';
import { trustStats } from '../data/portfolio.js';

export default function TrustStrip() {
  return (
    <section className="px-4 pb-8 sm:px-6 lg:px-8">
      <motion.div
        initial={{ opacity: 0, y: 28 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
        className="mx-auto grid max-w-7xl overflow-hidden rounded-[2rem] border border-slate-200/75 bg-white/70 shadow-soft backdrop-blur-2xl sm:grid-cols-2 lg:grid-cols-4"
      >
        {trustStats.map((item, index) => (
          <motion.div
            key={item.label}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.06, duration: 0.55 }}
            className="group relative border-b border-slate-200/70 p-6 last:border-b-0 sm:border-r lg:border-b-0"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-amber-100/0 to-amber-100/0 transition duration-300 group-hover:from-amber-100/50 group-hover:to-transparent" />
            <div className="relative">
              <p className="text-4xl font-black tracking-[-0.07em] text-slate-950">{item.value}</p>
              <p className="mt-2 text-sm font-bold leading-6 text-slate-500">{item.label}</p>
            </div>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
}
