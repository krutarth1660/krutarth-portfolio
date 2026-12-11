import { motion } from 'framer-motion';
import { Link, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Code2,
  Cpu,
  Layers,
  ShieldCheck,
} from 'lucide-react';
import { RESUME } from '../data/resume';
import { TechLogo } from '../components/ui/TechLogo';

export function ProjectDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const index = RESUME.projects.findIndex((p) => p.slug === slug);
  const project = index >= 0 ? RESUME.projects[index] : undefined;

  if (!project) {
    return (
      <div className="glass-panel rounded-[2rem] p-8 text-center">
        <h1 className="text-2xl font-bold text-white">Project Not Found</h1>
        <p className="mt-2 text-sm text-slate-300">
          The requested project could not be found.
        </p>
        <Link
          to="/projects"
          className="glass-pill mt-5 inline-flex items-center gap-2 rounded-xl px-4 py-2 text-xs font-semibold text-white"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Back to Projects</span>
        </Link>
      </div>
    );
  }

  const prevProject =
    index > 0 ? RESUME.projects[index - 1] : RESUME.projects[RESUME.projects.length - 1];
  const nextProject =
    index < RESUME.projects.length - 1 ? RESUME.projects[index + 1] : RESUME.projects[0];

  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      className="space-y-6"
    >
      <Link
        to="/projects"
        className="glass-pill inline-flex items-center gap-2 rounded-xl px-4 py-2 text-xs font-semibold text-slate-200 transition hover:border-white/30 hover:text-white"
      >
        <ArrowLeft className="h-4 w-4 text-cyan-300" />
        <span>Back to All Projects</span>
      </Link>

      {/* Main Header Card */}
      <section className="glass-panel rounded-[2rem] p-7 sm:p-10">
        <div className="flex flex-wrap items-center gap-2.5">
          <span className="glass-pill rounded-full px-3.5 py-1 font-mono text-xs text-cyan-200">
            {project.company}
          </span>
          <span className="glass-pill rounded-full px-3.5 py-1 font-mono text-xs text-slate-300">
            {project.period}
          </span>
          <span className="glass-pill rounded-full px-3.5 py-1 text-xs font-semibold text-emerald-200">
            {project.impact}
          </span>
        </div>

        <h1 className="glass-rgb-text mt-4 text-2xl font-extrabold sm:text-4xl">
          {project.title}
        </h1>
        <p className="mt-1 text-sm font-medium text-slate-300">
          Role: {project.role} · {project.category}
        </p>

        <p className="mt-5 text-sm leading-relaxed text-slate-200 sm:text-base">
          {project.description}
        </p>
      </section>

      {/* Languages & Tech Stack with Brand Logos */}
      <div className="grid gap-5 md:grid-cols-2">
        <section className="glass-panel rounded-2xl p-6">
          <div className="flex items-center gap-2.5 text-sm font-bold text-white">
            <Code2 className="h-5 w-5 text-cyan-300" />
            <h2>Languages Used</h2>
          </div>
          <div className="mt-4 flex flex-wrap gap-2.5">
            {project.languagesUsed.map((lang) => (
              <div
                key={lang}
                className="glass-pill inline-flex items-center gap-2 rounded-xl px-3.5 py-2 font-mono text-xs font-semibold text-cyan-100"
              >
                <TechLogo name={lang} size="md" />
                <span>{lang}</span>
              </div>
            ))}
          </div>
        </section>

        <section className="glass-panel rounded-2xl p-6">
          <div className="flex items-center gap-2.5 text-sm font-bold text-white">
            <Layers className="h-5 w-5 text-purple-300" />
            <h2>Frameworks, Databases &amp; Tools</h2>
          </div>
          <div className="mt-4 flex flex-wrap gap-2.5">
            {project.stack.map((tech) => (
              <div
                key={tech}
                className="glass-pill inline-flex items-center gap-2 rounded-xl px-3 py-2 font-mono text-xs text-slate-100"
              >
                <TechLogo name={tech} size="sm" />
                <span>{tech}</span>
              </div>
            ))}
          </div>
        </section>
      </div>

      {/* Architecture */}
      <section className="glass-panel rounded-2xl p-6 sm:p-7">
        <div className="flex items-center gap-2.5 text-base font-bold text-white">
          <Cpu className="h-5 w-5 text-amber-300" />
          <h2>System Architecture</h2>
        </div>
        <p className="mt-3 text-sm leading-relaxed text-slate-200">
          {project.architecture}
        </p>
      </section>

      {/* Key Features & Security */}
      <div className="grid gap-5 md:grid-cols-2">
        <section className="glass-panel rounded-2xl p-6">
          <div className="flex items-center gap-2.5 text-base font-bold text-white">
            <CheckCircle2 className="h-5 w-5 text-emerald-300" />
            <h2>Key Features &amp; Deliverables</h2>
          </div>
          <ul className="mt-4 space-y-2.5">
            {project.keyFeatures.map((feature) => (
              <li
                key={feature}
                className="flex items-start gap-2.5 text-sm text-slate-200"
              >
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-300" />
                <span>{feature}</span>
              </li>
            ))}
          </ul>
        </section>

        <section className="glass-panel rounded-2xl p-6">
          <div className="flex items-center gap-2.5 text-base font-bold text-white">
            <ShieldCheck className="h-5 w-5 text-sky-300" />
            <h2>Security &amp; Reliability</h2>
          </div>
          <ul className="mt-4 space-y-2.5">
            {project.securityMeasures.map((measure) => (
              <li
                key={measure}
                className="flex items-start gap-2.5 text-sm text-slate-200"
              >
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-sky-300" />
                <span>{measure}</span>
              </li>
            ))}
          </ul>
        </section>
      </div>

      {/* Previous / Next Project Navigation */}
      <div className="grid gap-4 pt-2 sm:grid-cols-2">
        <Link
          to={`/projects/${prevProject.slug}`}
          className="glass-panel glass-panel-hover flex items-center justify-between rounded-2xl p-4"
        >
          <div className="flex items-center gap-3">
            <ArrowLeft className="h-4 w-4 text-cyan-300" />
            <div>
              <div className="text-[11px] text-slate-400 uppercase">Previous Project</div>
              <div className="text-sm font-bold text-white">{prevProject.title}</div>
            </div>
          </div>
        </Link>

        <Link
          to={`/projects/${nextProject.slug}`}
          className="glass-panel glass-panel-hover flex items-center justify-between rounded-2xl p-4 text-right"
        >
          <div className="ml-auto flex items-center gap-3">
            <div>
              <div className="text-[11px] text-slate-400 uppercase">Next Project</div>
              <div className="text-sm font-bold text-white">{nextProject.title}</div>
            </div>
            <ArrowRight className="h-4 w-4 text-cyan-300" />
          </div>
        </Link>
      </div>
    </motion.div>
  );
}
