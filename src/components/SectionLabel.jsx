export default function SectionLabel({ children }) {
  return (
    <span className="inline-flex items-center gap-2 rounded-full border border-slate-200/80 bg-white/75 px-3.5 py-2 text-xs font-black uppercase tracking-[0.18em] text-slate-500 shadow-soft backdrop-blur-xl">
      <span className="h-1.5 w-1.5 rounded-full bg-slate-950" />
      {children}
    </span>
  );
}
