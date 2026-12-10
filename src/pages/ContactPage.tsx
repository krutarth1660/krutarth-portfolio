import { useState, type FormEvent } from 'react';
import { motion } from 'framer-motion';
import {
  Check,
  Copy,
  ExternalLink,
  Mail,
  MapPin,
  Phone,
  Printer,
  Send,
} from 'lucide-react';
import { RESUME } from '../data/resume';
import { GitHubIcon, LinkedInIcon } from '../components/ui/SocialIcons';

export function ContactPage() {
  const [copiedField, setCopiedField] = useState<'email' | 'phone' | null>(null);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleCopy = async (value: string, field: 'email' | 'phone') => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(field);
      setTimeout(() => setCopiedField(null), 2000);
    } catch {
      // Ignore if clipboard permission is unavailable
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) return;
    const subject = encodeURIComponent(`Portfolio Inquiry from ${name.trim()}`);
    const body = encodeURIComponent(
      `Name: ${name.trim()}\nEmail: ${email.trim()}\n\nMessage:\n${message.trim()}`,
    );
    window.location.href = `mailto:${RESUME.email}?subject=${subject}&body=${body}`;
    setSubmitted(true);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      className="space-y-7"
    >
      <section className="glass-panel rounded-[2rem] p-7 sm:p-9">
        <div className="flex items-start gap-3">
          <div className="glass-pill mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl">
            <Mail className="h-5 w-5 text-cyan-300" />
          </div>
          <div>
            <h1 className="glass-rgb-text text-2xl font-extrabold sm:text-4xl">
              Contact Us
            </h1>
            <p className="mt-1 text-sm text-slate-300">
              Reach out for Full-Stack Software Engineering, Cyber Security-focused Web Architecture, or IT Infrastructure opportunities.
            </p>
          </div>
        </div>
      </section>

      <div className="grid gap-6 lg:grid-cols-5">
        {/* Direct Contact Details */}
        <section className="glass-panel flex flex-col justify-between gap-6 rounded-[2rem] p-7 lg:col-span-2">
          <div className="space-y-5">
            <h2 className="text-lg font-bold text-white">Direct Details</h2>

            <div className="space-y-3 text-sm">
              <div className="glass-pill flex items-center justify-between gap-2 rounded-xl px-4 py-3">
                <div className="flex items-center gap-2.5 overflow-hidden">
                  <Mail className="h-4 w-4 shrink-0 text-cyan-300" />
                  <span className="truncate text-slate-200">{RESUME.email}</span>
                </div>
                <button
                  type="button"
                  onClick={() => handleCopy(RESUME.email, 'email')}
                  className="cursor-pointer text-xs font-semibold text-cyan-300 hover:text-white"
                >
                  {copiedField === 'email' ? (
                    <Check className="h-4 w-4 text-emerald-300" />
                  ) : (
                    <Copy className="h-4 w-4" />
                  )}
                </button>
              </div>

              <div className="glass-pill flex items-center justify-between gap-2 rounded-xl px-4 py-3">
                <div className="flex items-center gap-2.5">
                  <Phone className="h-4 w-4 shrink-0 text-emerald-300" />
                  <span className="text-slate-200">{RESUME.phone}</span>
                </div>
                <button
                  type="button"
                  onClick={() => handleCopy(RESUME.phone, 'phone')}
                  className="cursor-pointer text-xs font-semibold text-emerald-300 hover:text-white"
                >
                  {copiedField === 'phone' ? (
                    <Check className="h-4 w-4 text-emerald-300" />
                  ) : (
                    <Copy className="h-4 w-4" />
                  )}
                </button>
              </div>

              <div className="glass-pill flex items-center gap-2.5 rounded-xl px-4 py-3 text-slate-200">
                <MapPin className="h-4 w-4 shrink-0 text-rose-300" />
                <span>{RESUME.location}</span>
              </div>
            </div>

            <div className="flex flex-wrap gap-2.5 pt-2">
              <a
                href={RESUME.github}
                target="_blank"
                rel="noreferrer"
                className="glass-pill flex items-center gap-2 rounded-xl px-4 py-2 text-xs font-semibold text-slate-100 transition hover:border-white/30"
              >
                <GitHubIcon className="h-4 w-4 text-purple-300" />
                <span>GitHub</span>
                <ExternalLink className="h-3 w-3 opacity-60" />
              </a>

              <a
                href={RESUME.linkedin}
                target="_blank"
                rel="noreferrer"
                className="glass-pill flex items-center gap-2 rounded-xl px-4 py-2 text-xs font-semibold text-slate-100 transition hover:border-white/30"
              >
                <LinkedInIcon className="h-4 w-4 text-sky-300" />
                <span>LinkedIn</span>
                <ExternalLink className="h-3 w-3 opacity-60" />
              </a>
            </div>
          </div>

          <button
            type="button"
            onClick={() => window.print()}
            className="glass-pill flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl px-4 py-3 text-xs font-semibold text-white transition hover:border-white/35 hover:bg-white/12"
          >
            <Printer className="h-4 w-4 text-purple-300" />
            <span>Print / Save Page as PDF</span>
          </button>
        </section>

        {/* Contact Form */}
        <section className="glass-panel rounded-[2rem] p-7 lg:col-span-3">
          <h2 className="text-lg font-bold text-white">Send a Message</h2>
          <p className="mt-1 text-xs text-slate-300">
            Fill in your details below to open a pre-filled email directly to {RESUME.shortName}.
          </p>

          <form onSubmit={handleSubmit} className="mt-5 space-y-4">
            <div>
              <label
                htmlFor="contact-name"
                className="mb-1.5 block text-xs font-semibold text-slate-200"
              >
                Your Name
              </label>
              <input
                id="contact-name"
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Enter your name"
                className="glass-pill w-full rounded-xl px-4 py-2.5 text-sm text-white placeholder-slate-400 outline-none focus:border-cyan-300/60"
              />
            </div>

            <div>
              <label
                htmlFor="contact-email"
                className="mb-1.5 block text-xs font-semibold text-slate-200"
              >
                Your Email
              </label>
              <input
                id="contact-email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@company.com"
                className="glass-pill w-full rounded-xl px-4 py-2.5 text-sm text-white placeholder-slate-400 outline-none focus:border-cyan-300/60"
              />
            </div>

            <div>
              <label
                htmlFor="contact-message"
                className="mb-1.5 block text-xs font-semibold text-slate-200"
              >
                Message
              </label>
              <textarea
                id="contact-message"
                rows={4}
                required
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Tell me about your project or role..."
                className="glass-pill w-full rounded-xl px-4 py-2.5 text-sm text-white placeholder-slate-400 outline-none focus:border-cyan-300/60"
              />
            </div>

            <button
              type="submit"
              className="glass-pill flex cursor-pointer items-center gap-2 rounded-xl px-5 py-2.5 text-xs font-semibold text-white transition hover:border-cyan-300/50 hover:bg-white/15"
            >
              <Send className="h-4 w-4 text-cyan-300" />
              <span>Send Message</span>
            </button>

            {submitted && (
              <p className="text-xs text-emerald-300">
                Email client opened with your message. You can also copy {RESUME.email} directly.
              </p>
            )}
          </form>
        </section>
      </div>
    </motion.div>
  );
}
