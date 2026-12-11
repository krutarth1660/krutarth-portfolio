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
  Terminal,
} from 'lucide-react';
import { RESUME } from '../data/resume';
import { GitHubIcon, LinkedInIcon } from '../components/ui/SocialIcons';
import { TechLogo } from '../components/ui/TechLogo';

const CORE_LOGOS = [
  'TypeScript',
  'JavaScript',
  'PHP',
  'React.js',
  'Next.js',
  'Tailwind CSS',
  'Node.js',
  'GraphQL',
  'PostgreSQL',
  'MySQL',
  'MongoDB',
  'Prisma ORM',
  'Strapi',
  'OWASP Top 10',
];

const EXPLORE_CARDS = [
  {
    title: 'Work Languages & Stack',
    description:
      'Explore all 8 technical domains with brand logos, search filtering, and production usage.',
    to: '/languages',
    icon: Code2,
    accent: 'text-emerald-300',
  },
  {
    title: 'Work Experience & Education',
    description:
      'Timeline across TheDigitalJams, Codage Habitation (Software + IT), and B.Sc. IT Cyber Security.',
    to: '/experience',
    icon: Briefcase,
    accent: 'text-amber-300',
  },
  {
    title: 'Projects & Architecture',
    description:
      'Tap any project to inspect languages used, system architecture, features, and security.',
    to: '/projects',
    icon: FolderGit2,
    accent: 'text-purple-300',
  },
  {
    title: 'Contact Us',
    description:
      'Send a direct inquiry, copy contact details, or print/save the portfolio as a PDF.',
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
      {/* HERO BENTO */}
      <section className="glass-panel relative overflow-hidden rounded-[2rem] p-6 sm:p-10">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
          {/* Left Column */}
          <div className="flex flex-col gap-6 lg:col-span-7">
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="glass-pill inline-flex items-center gap-2 rounded-full px-3.5 py-1 text-xs font-medium text-emerald-200">
                <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-400" />
                Open to Full-Stack &amp; IT Infrastructure Roles
              </span>
              <span className="glass-pill inline-flex items-center gap-1.5 rounded-full px-3.5 py-1 text-xs text-slate-300">
                <MapPin className="h-3.5 w-3.5 text-rose-300" />
                {RESUME.location}
              </span>
            </div>

            <div className="space-y-3">
              <h1 className="glass-rgb-text text-3xl font-extrabold tracking-tight sm:text-5xl">
                {RESUME.name}
              </h1>
              <p className="text-base font-semibold tracking-wide text-slate-200 sm:text-xl">
                {RESUME.headline}
              </p>
              <p className="max-w-2xl text-sm leading-relaxed text-slate-300">
                Architecting secure, scalable web platforms and high-availability IT
                infrastructure — from custom PHP MVC &amp; Next.js/GraphQL systems to
                enterprise networks and OWASP Top 10 hardening.
              </p>
            </div>

            {/* Primary Action Buttons */}
            <div className="flex flex-wrap gap-3">
              <Link
                to="/projects"
                className="glass-pill flex items-center gap-2 rounded-xl border-cyan-300/40 bg-white/12 px-5 py-2.5 text-xs font-bold text-white transition hover:border-cyan-300/70 hover:bg-white/18 sm:text-sm"
              >
                <FolderGit2 className="h-4 w-4 text-cyan-300" />
                <span>View Projects</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                to="/languages"
                className="glass-pill flex items-center gap-2 rounded-xl px-5 py-2.5 text-xs font-semibold text-slate-100 transition hover:border-white/35 hover:bg-white/12 sm:text-sm"
              >
                <Code2 className="h-4 w-4 text-emerald-300" />
                <span>Work Languages</span>
              </Link>
              <Link
                to="/contact"
                className="glass-pill flex items-center gap-2 rounded-xl px-5 py-2.5 text-xs font-semibold text-slate-100 transition hover:border-white/35 hover:bg-white/12 sm:text-sm"
              >
                <Mail className="h-4 w-4 text-purple-300" />
                <span>Contact Us</span>
              </Link>
            </div>

            {/* Direct Contact Strip */}
            <div className="flex flex-wrap gap-2.5 pt-1">
              <a
                href={`mailto:${RESUME.email}`}
                className="glass-pill flex items-center gap-2 rounded-lg px-3 py-1.5 text-xs text-slate-200 transition hover:text-white"
              >
                <Mail className="h-3.5 w-3.5 text-cyan-300" />
                <span>{RESUME.email}</span>
              </a>
              <a
                href={`tel:${RESUME.phone.replace(/\s+/g, '')}`}
                className="glass-pill flex items-center gap-2 rounded-lg px-3 py-1.5 text-xs text-slate-200 transition hover:text-white"
              >
                <Phone className="h-3.5 w-3.5 text-emerald-300" />
                <span>{RESUME.phone}</span>
              </a>
              <a
                href={RESUME.github}
                target="_blank"
                rel="noreferrer"
                className="glass-pill flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs text-slate-200 transition hover:text-white"
              >
                <GitHubIcon className="h-3.5 w-3.5 text-purple-300" />
                <span>GitHub</span>
                <ExternalLink className="h-3 w-3 opacity-60" />
              </a>
              <a
                href={RESUME.linkedin}
                target="_blank"
                rel="noreferrer"
                className="glass-pill flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs text-slate-200 transition hover:text-white"
              >
                <LinkedInIcon className="h-3.5 w-3.5 text-sky-300" />
                <span>LinkedIn</span>
                <ExternalLink className="h-3 w-3 opacity-60" />
              </a>
            </div>
          </div>

          {/* Right Column: Frosted Glass Developer Profile Card */}
          <div className="lg:col-span-5">
            <div className="glass-pill overflow-hidden rounded-2xl border border-white/15 bg-black/35">
              <div className="flex items-center justify-between border-b border-white/10 px-4 py-2.5">
                <div className="flex items-center gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-full bg-rose-400/90" />
                  <span className="h-2.5 w-2.5 rounded-full bg-amber-300/90" />
                  <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/90" />
                </div>
                <span className="flex items-center gap-1.5 font-mono text-[11px] text-slate-400">
                  <Terminal className="h-3 w-3 text-cyan-300" />
                  krutarth.profile.ts
                </span>
              </div>
              <pre className="overflow-x-auto p-4 font-mono text-xs leading-relaxed text-slate-200">
                <code>{`export const engineer = {
  name: "Krutarth M. Visavadiya",
  role: "Full-Stack & IT Specialist",
  experience: "14+ Months",
  degree: "B.Sc. IT (Cyber Security)",
  cgpa: "8.21 / 10.0",
  coreStack: [
    "TypeScript", "React", "Next.js",
    "Node.js", "PHP MVC", "GraphQL"
  ],
  security: ["OWASP Top 10", "JWT", "RBAC"],
  releaseRecord: "Zero Critical Defects"
};`}</code>
              </pre>
            </div>
          </div>
        </div>

        {/* Metrics Strip */}
        <div className="mt-8 grid grid-cols-2 gap-3 border-t border-white/10 pt-6 sm:grid-cols-4">
          {RESUME.stats.map((stat) => (
            <div key={stat.label} className="glass-pill rounded-2xl px-4 py-3.5">
              <div className="glass-rgb-text text-xl font-bold sm:text-2xl">
                {stat.value}
              </div>
              <div className="mt-1 text-xs text-slate-300">{stat.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* CORE TECH LOGOS STRIP */}
      <section className="glass-panel rounded-2xl p-5 sm:p-6">
        <div className="mb-3 flex items-center justify-between">
          <span className="text-xs font-bold tracking-widest text-slate-300 uppercase">
            Core Languages &amp; Technologies
          </span>
          <Link
            to="/languages"
            className="text-xs font-semibold text-cyan-300 hover:underline"
          >
            View All Stack →
          </Link>
        </div>
        <div className="flex flex-wrap gap-2.5">
          {CORE_LOGOS.map((tech) => (
            <div
              key={tech}
              className="glass-pill flex items-center gap-2 rounded-xl px-3 py-2 text-xs font-medium text-slate-100"
            >
              <TechLogo name={tech} />
              <span>{tech}</span>
            </div>
          ))}
        </div>
      </section>

      {/* PROFESSIONAL PROFILE */}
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

      {/* FEATURED PROJECTS PREVIEW */}
      <section className="space-y-4">
        <div className="flex items-center justify-between px-1">
          <div>
            <h2 className="text-lg font-bold text-white sm:text-xl">
              Featured Projects
            </h2>
            <p className="text-xs text-slate-300 sm:text-sm">
              Tap any project to inspect its full languages, architecture, and security details
            </p>
          </div>
          <Link
            to="/projects"
            className="text-xs font-semibold text-cyan-300 hover:underline"
          >
            All Projects →
          </Link>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          {RESUME.projects.slice(0, 2).map((project) => (
            <Link
              key={project.slug}
              to={`/projects/${project.slug}`}
              className="glass-panel glass-panel-hover group flex flex-col justify-between rounded-2xl p-6"
            >
              <div>
                <div className="flex items-center justify-between text-xs text-cyan-300">
                  <span className="font-mono">{project.company}</span>
                  <ArrowRight className="h-4 w-4 text-slate-400 transition-transform group-hover:translate-x-1 group-hover:text-white" />
                </div>
                <h3 className="mt-1.5 text-lg font-bold text-white">
                  {project.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-300">
                  {project.description}
                </p>
              </div>
              <div className="mt-4 flex flex-wrap gap-2 border-t border-white/10 pt-3">
                {project.languagesUsed.map((lang) => (
                  <span
                    key={lang}
                    className="glass-pill inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1 font-mono text-xs text-slate-100"
                  >
                    <TechLogo name={lang} />
                    <span>{lang}</span>
                  </span>
                ))}
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* EXPLORE PORTFOLIO PAGES */}
      <section className="space-y-4">
        <div className="px-1">
          <h2 className="text-lg font-bold text-white sm:text-xl">
            Explore Portfolio Pages
          </h2>
          <p className="text-xs text-slate-300 sm:text-sm">
            Dedicated pages for every part of my engineering and IT background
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
