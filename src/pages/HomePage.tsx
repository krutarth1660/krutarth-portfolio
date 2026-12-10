import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Briefcase,
  Code2,
  ExternalLink,
  FolderGit2,
  Mail,
  MapPin,
  Phone,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import { RESUME } from '../data/resume';
import { GitHubIcon, LinkedInIcon } from '../components/ui/SocialIcons';

const EXPLORE_CARDS = [
  {
    title: 'Work Languages & Stack',
    description:
      'TypeScript, JavaScript, PHP, React.js, Next.js, Node.js, GraphQL, PostgreSQL, Prisma, OWASP & IT tooling.',
    to: '/languages',
    icon: Code2,
    accent: 'text-emerald-300',
  },
  {
    title: 'Work Experience & Education',
    description:
      'TheDigitalJams (Full-Stack Engineer), Codage Habitation (Software + IT Infrastructure), and B.Sc. IT Cyber Security.',
    to: '/experience',
    icon: Briefcase,
    accent: 'text-amber-300',
  },
  {
    title: 'Projects & Architecture',
    description:
      'Tap any project to inspect the exact languages used, architecture, features, and security implementations.',
    to: '/projects',
    icon: FolderGit2,
    accent: 'text-purple-300',
  },
  {
    title: 'Contact Us',
    description:
      'Send a message directly, copy email/phone, or print/save the resume.',
    to: '/contact',
    icon: Mail,
    accent: 'text-cyan-300',
  },
];

export function HomePage() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      className="flex flex-col gap-8"
    >
      {/* Hero Glass Card */}
      <section className="glass-panel relative overflow-hidden rounded-[2rem] p-7 sm:p-11">
        <div className="flex flex-col gap-7">
          <div className="flex flex-wrap items-center gap-3">
            <span className="glass-pill inline-flex items-center gap-2 rounded-full px-3.5 py-1 text-xs font-medium text-cyan-200">
              <Sparkles className="h-3.5 w-3.5 text-cyan-300" />
              Available for Full-Stack &amp; IT Infrastructure Roles
            </span>
            <span className="glass-pill inline-flex items-center gap-1.5 rounded-full px-3.5 py-1 text-xs text-slate-300">
              <MapPin className="h-3.5 w-3.5 text-rose-300" />
              {RESUME.location}
            </span>
          </div>

          <div className="space-y-3">
            <h1 className="glass-rgb-text text-3xl font-extrabold tracking-tight sm:text-5xl lg:text-6xl">
              {RESUME.name}
            </h1>
            <p className="text-base font-medium tracking-wide text-slate-200 sm:text-xl">
              {RESUME.headline}
            </p>
          </div>

          {/* Direct Contact Links */}
          <div className="flex flex-wrap gap-3">
            <a
              href={`mailto:${RESUME.email}`}
              className="glass-pill flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs font-medium text-slate-100 transition hover:border-white/30 hover:bg-white/12 sm:text-sm"
            >
              <Mail className="h-4 w-4 text-cyan-300" />
              <span>{RESUME.email}</span>
            </a>
            <a
              href={`tel:${RESUME.phone.replace(/\s+/g, '')}`}
              className="glass-pill flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs font-medium text-slate-100 transition hover:border-white/30 hover:bg-white/12 sm:text-sm"
            >
              <Phone className="h-4 w-4 text-emerald-300" />
              <span>{RESUME.phone}</span>
            </a>
            <a
              href={RESUME.github}
              target="_blank"
              rel="noreferrer"
              className="glass-pill flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs font-medium text-slate-100 transition hover:border-white/30 hover:bg-white/12 sm:text-sm"
            >
              <GitHubIcon className="h-4 w-4 text-purple-300" />
              <span>{RESUME.githubHandle}</span>
              <ExternalLink className="h-3 w-3 opacity-60" />
            </a>
            <a
              href={RESUME.linkedin}
              target="_blank"
              rel="noreferrer"
              className="glass-pill flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs font-medium text-slate-100 transition hover:border-white/30 hover:bg-white/12 sm:text-sm"
            >
              <LinkedInIcon className="h-4 w-4 text-sky-300" />
              <span>LinkedIn</span>
              <ExternalLink className="h-3 w-3 opacity-60" />
            </a>
          </div>

          {/* Metrics Strip */}
          <div className="grid grid-cols-2 gap-3 pt-2 sm:grid-cols-4">
            {RESUME.stats.map((stat) => (
              <div key={stat.label} className="glass-pill rounded-2xl px-4 py-3.5">
                <div className="glass-rgb-text text-xl font-bold sm:text-2xl">
                  {stat.value}
                </div>
                <div className="mt-1 text-xs text-slate-300">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Professional Profile */}
      <section className="glass-panel rounded-[2rem] p-7 sm:p-9">
        <div className="flex items-start gap-3">
          <div className="glass-pill mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl">
            <ShieldCheck className="h-5 w-5 text-cyan-300" />
          </div>
          <div>
            <h2 className="text-xl font-bold text-white sm:text-2xl">
              Professional Profile
            </h2>
            <p className="text-xs text-slate-300 sm:text-sm">
              Full-Stack Software Delivery · Cyber Security · Enterprise IT Operations
            </p>
          </div>
        </div>
        <p className="mt-4 text-sm leading-relaxed text-slate-200/95 sm:text-base">
          {RESUME.profile}
        </p>
      </section>

      {/* Explore Portfolio Pages */}
      <section className="space-y-4">
        <div className="px-1">
          <h2 className="text-lg font-bold text-white sm:text-xl">
            Explore Portfolio Sections
          </h2>
          <p className="text-xs text-slate-300 sm:text-sm">
            Navigate through dedicated pages for languages, experience, projects, and contact
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          {EXPLORE_CARDS.map((card) => {
            const Icon = card.icon;
            return (
              <Link
                key={card.to}
                to={card.to}
                className="glass-panel glass-panel-hover group flex flex-col justify-between rounded-2xl p-6"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <div className="glass-pill flex h-10 w-10 items-center justify-center rounded-xl">
                      <Icon className={`h-5 w-5 ${card.accent}`} />
                    </div>
                    <ArrowRight className="h-4 w-4 text-slate-400 transition-transform group-hover:translate-x-1 group-hover:text-white" />
                  </div>
                  <h3 className="mt-4 text-lg font-bold text-white">{card.title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-slate-300">
                    {card.description}
                  </p>
                </div>
                <div className="mt-4 text-xs font-semibold text-cyan-300">
                  Open Page →
                </div>
              </Link>
            );
          })}
        </div>
      </section>
    </motion.div>
  );
}
