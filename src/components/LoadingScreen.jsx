import { motion } from 'framer-motion';
import { personal } from '../data/portfolio.js';

export default function LoadingScreen() {
  return (
    <motion.div
      className="fixed inset-0 z-[90] grid place-items-center bg-[#fffaf2]"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.55, ease: 'easeInOut' }}
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(251,146,60,.28),transparent_35rem),radial-gradient(circle_at_85%_15%,rgba(56,189,248,.25),transparent_30rem)]" />
      <motion.div
        initial={{ scale: 0.92, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className="relative text-center"
      >
        <div className="mx-auto mb-5 grid h-20 w-20 place-items-center rounded-[2rem] border border-white/80 bg-white/70 text-2xl font-black shadow-gloss backdrop-blur-2xl">
          JS
        </div>
        <p className="text-xs font-black uppercase tracking-[0.34em] text-slate-500">{personal.brand}</p>
        <div className="mx-auto mt-6 h-1.5 w-44 overflow-hidden rounded-full bg-slate-200">
          <motion.div
            className="h-full rounded-full bg-gradient-to-r from-orange-500 via-fuchsia-500 to-sky-500"
            initial={{ width: '0%' }}
            animate={{ width: '100%' }}
            transition={{ duration: 0.95, ease: 'easeInOut' }}
          />
        </div>
      </motion.div>
    </motion.div>
  );
}
