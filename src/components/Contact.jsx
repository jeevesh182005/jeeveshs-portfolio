import { useMemo, useState } from 'react';
import emailjs from '@emailjs/browser';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, CheckCircle2, Copy, ExternalLink, Mail, MessageCircle, Send, X } from 'lucide-react';
import FadeIn from './FadeIn.jsx';
import SectionLabel from './SectionLabel.jsx';
import { GOOGLE_FORM_LINK, personal } from '../data/portfolio.js';

const projectTypes = [
  'Landing Page',
  'Full Business Website',
  'Social Media Handling',
  'CRM / Lead System',
  'App / PWA',
  'Redesign / Upgrade',
];

export default function Contact() {
  const [form, setForm] = useState({
    name: '',
    email: '',
    type: projectTypes[0],
    message: '',
  });

  const [toast, setToast] = useState(null);
  const [isSending, setIsSending] = useState(false);

  const whatsappMessage = useMemo(() => {
    const lines = [
      `Hi Jeevesh, I need help with: ${form.type}`,
      form.name ? `Name: ${form.name}` : '',
      form.email ? `Email: ${form.email}` : '',
      form.message ? `Details: ${form.message}` : '',
    ].filter(Boolean);

    return `${personal.whatsapp}?text=${encodeURIComponent(lines.join('\n'))}`;
  }, [form]);

  const showToast = (title, text) => {
    setToast({ title, text });
    window.setTimeout(() => setToast(null), 4200);
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (isSending) return;

    const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID;
    const ownerTemplateId = import.meta.env.VITE_EMAILJS_OWNER_TEMPLATE_ID;
    const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

    if (!serviceId || !ownerTemplateId || !publicKey) {
      showToast(
        'Email setup missing',
        'EmailJS environment variables are missing. Please check your .env file.'
      );
      return;
    }

    const templateParams = {
      from_name: form.name,
      from_email: form.email,
      reply_to: form.email,
      project_type: form.type,
      message: form.message,
      owner_email: personal.email,
      whatsapp_number: personal.whatsappNumber,
    };

    try {
      setIsSending(true);

      showToast(
        'Sending enquiry...',
        'Please wait while your project details are being sent.'
      );

      await emailjs.send(
        serviceId,
        ownerTemplateId,
        templateParams,
        {
          publicKey,
        }
      );

      showToast(
        'Enquiry sent successfully',
        'Your project details were sent. A confirmation email will also be sent if Auto-Reply is linked in EmailJS.'
      );

      setForm({
        name: '',
        email: '',
        type: projectTypes[0],
        message: '',
      });
    } catch (error) {
      console.error('EmailJS Error:', error);

      showToast(
        'Email failed',
        'Please try again or contact me directly through WhatsApp.'
      );
    } finally {
      setIsSending(false);
    }
  };

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(personal.email);
      showToast('Email copied', `${personal.email} is copied to clipboard.`);
    } catch {
      showToast('Copy failed', 'You can manually copy the email from the contact card.');
    }
  };

  return (
    <section id="contact" className="section-padding px-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="relative overflow-hidden rounded-[2.5rem] border border-slate-200/80 bg-white/76 p-4 shadow-crisp backdrop-blur-2xl sm:p-6 lg:p-8">
          <div className="absolute -right-32 -top-32 h-72 w-72 rounded-full bg-amber-300/20 blur-3xl" />
          <div className="absolute -bottom-28 -left-28 h-72 w-72 rounded-full bg-slate-900/10 blur-3xl" />

          <div className="relative grid gap-8 lg:grid-cols-[0.92fr_1.08fr] lg:items-start">
            <FadeIn className="lg:sticky lg:top-32">
              <SectionLabel>Start a project</SectionLabel>

              <h2 className="mt-6 text-balance text-4xl font-black tracking-[-0.06em] text-slate-950 sm:text-5xl lg:text-6xl">
                Let’s build something people actually remember.
              </h2>

              <p className="mt-6 text-lg font-semibold leading-8 text-slate-600">
                Tell me what you need: landing page, full website, social media handling, CRM, app, PWA or a complete digital growth stack.
              </p>

              <div className="mt-8 grid gap-3">
                <a
                  href={personal.whatsapp}
                  target="_blank"
                  rel="noreferrer"
                  className="group flex items-center justify-between rounded-[1.5rem] border border-slate-200 bg-white/78 p-4 transition hover:-translate-y-1 hover:shadow-soft focus-ring"
                >
                  <span className="flex items-center gap-3 font-black">
                    <MessageCircle size={20} /> +91 {personal.whatsappNumber}
                  </span>
                  <ExternalLink size={18} className="transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>

                <button
                  type="button"
                  onClick={copyEmail}
                  className="group flex items-center justify-between rounded-[1.5rem] border border-slate-200 bg-white/78 p-4 text-left transition hover:-translate-y-1 hover:shadow-soft focus-ring"
                >
                  <span className="flex items-center gap-3 font-black">
                    <Mail size={20} /> {personal.email}
                  </span>
                  <Copy size={18} />
                </button>

                <a
                  href={GOOGLE_FORM_LINK}
                  target="_blank"
                  rel="noreferrer"
                  className="group flex items-center justify-between rounded-[1.5rem] border border-slate-200 bg-white/78 p-4 transition hover:-translate-y-1 hover:shadow-soft focus-ring"
                >
                  <span className="flex items-center gap-3 font-black">
                    <Send size={20} /> Detailed Google Form
                  </span>
                  <ExternalLink size={18} />
                </a>
              </div>
            </FadeIn>

            <FadeIn delay={0.08} className="rounded-[2rem] border border-slate-200 bg-white p-5 shadow-soft sm:p-7">
              <form onSubmit={handleSubmit}>
                <div className="grid gap-4 sm:grid-cols-2">
                  <label className="field-label">
                    Your name
                    <input
                      className="field"
                      value={form.name}
                      onChange={(event) => setForm({ ...form, name: event.target.value })}
                      placeholder="Business owner name"
                      required
                    />
                  </label>

                  <label className="field-label">
                    Email
                    <input
                      className="field"
                      type="email"
                      value={form.email}
                      onChange={(event) => setForm({ ...form, email: event.target.value })}
                      placeholder="name@example.com"
                      required
                    />
                  </label>
                </div>

                <label className="field-label mt-4">
                  Project type
                  <select
                    className="field"
                    value={form.type}
                    onChange={(event) => setForm({ ...form, type: event.target.value })}
                  >
                    {projectTypes.map((type) => (
                      <option key={type}>{type}</option>
                    ))}
                  </select>
                </label>

                <label className="field-label mt-4">
                  Message
                  <textarea
                    className="field min-h-36 resize-none"
                    value={form.message}
                    onChange={(event) => setForm({ ...form, message: event.target.value })}
                    placeholder="Tell me about your business, pages/features needed, deadline, and budget range."
                    required
                  />
                </label>

                <button
                  type="submit"
                  disabled={isSending}
                  className="btn btn-primary mt-6 w-full justify-center disabled:cursor-not-allowed disabled:opacity-70"
                >
                  {isSending ? 'Sending enquiry...' : 'Send project enquiry'}
                  <ArrowRight size={18} />
                </button>

                <a
                  href={whatsappMessage}
                  target="_blank"
                  rel="noreferrer"
                  className="btn btn-secondary mt-3 w-full justify-center"
                >
                  Continue on WhatsApp <MessageCircle size={17} />
                </a>

                <a
                  href={GOOGLE_FORM_LINK}
                  target="_blank"
                  rel="noreferrer"
                  className="btn btn-secondary mt-3 w-full justify-center"
                >
                  Open full inquiry form <ExternalLink size={17} />
                </a>

                <p className="mt-4 flex items-start gap-2 text-xs font-bold leading-6 text-slate-500">
                  <CheckCircle2 className="mt-0.5 shrink-0 text-emerald-500" size={16} />
                  This form sends your enquiry by email. You can also continue through WhatsApp or use the detailed Google Form.
                </p>
              </form>
            </FadeIn>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {toast ? (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            className="fixed bottom-5 right-5 z-[95] w-[min(92vw,390px)] rounded-[1.4rem] border border-slate-200 bg-white p-4 text-slate-950 shadow-crisp"
          >
            <button
              className="absolute right-3 top-3 text-slate-400"
              onClick={() => setToast(null)}
              aria-label="Close notification"
            >
              <X size={17} />
            </button>

            <p className="pr-8 text-sm font-black">{toast.title}</p>
            <p className="mt-1 pr-8 text-sm font-semibold leading-6 text-slate-500">{toast.text}</p>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </section>
  );
}