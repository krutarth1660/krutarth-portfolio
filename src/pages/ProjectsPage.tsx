import { useState } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight, FolderGit2 } from 'lucide-react';
import { RESUME } from '../data/resume';
import { TechLogo } from '../components/ui/TechLogo';

const PROJECT_FILTERS = ['All', 'TheDigitalJams', 'Codage Habitation'];

export function ProjectsPage() {
  const [companyFilter, setCompanyFilter] = useState('All');

  const filteredProjects =
    companyFilter === 'All'
      ? RESUME.projects
      : RESUME.projects.filter((p) => p.company === companyFilter);

  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      className="space-y-7"
    >
      <section className="glass-panel rounded-[2rem] p-7 sm:p-9">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-center">
          <div className="flex items-start gap-3">
            <div className="glass-pill mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl">
              <FolderGit2 className="h-5 w-5 text-purple-300" />
            </div>
            <div>
              <h1 className="glass-rgb-text text-2xl font-extrabold sm:text-4xl">
                Projects &amp; Systems Built
              </h1>
              <p className="mt-1 text-sm text-slate-300">
                Tap any project to inspect its programming languages, frameworks, system architecture, and security controls.
              </p>
            </div>
          </div>

          <div className="flex flex-wrap gap-2">
            {PROJECT_FILTERS.map((filter) => (
              <button
                key={filter}
                type="button"
                onClick={() => setCompanyFilter(filter)}
                className={`cursor-pointer rounded-xl px-3.5 py-1.5 text-xs font-semibold transition ${
                  companyFilter === filter
                    ? 'glass-pill border-cyan-300/50 text-white'
                    : 'bg-white/5 text-slate-300 hover:bg-white/10 hover:text-white'
                }`}
              >
                {filter}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="grid gap-5 md:grid-cols-2">
        {filteredProjects.map((project) => (
          <Link
            key={project.slug}
            to={`/projects/${project.slug}`}
            className="glass-panel glass-panel-hover group flex flex-col justify-between rounded-[1.75rem] p-6"
          >
            <div>
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono text-xs text-cyan-300">
                  {project.company} · {project.period}
                </span>
                <ArrowRight className="h-4 w-4 text-slate-400 transition-transform group-hover:translate-x-1 group-hover:text-white" />
              </div>

              <h2 className="mt-2 text-xl font-bold text-white">
                {project.title}
              </h2>

              <div className="mt-2 inline-block rounded-lg bg-white/8 px-2.5 py-1 text-xs font-semibold text-emerald-200">
                {project.impact}
              </div>

              <p className="mt-3 text-sm leading-relaxed text-slate-300">
                {project.description}
              </p>

              <div className="mt-4">
                <div className="mb-2 text-[11px] font-semibold tracking-wider text-slate-400 uppercase">
                  Languages Used
                </div>
                <div className="flex flex-wrap gap-2">
                  {project.languagesUsed.map((lang) => (
                    <span
                      key={lang}
                      className="glass-pill inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1 font-mono text-xs text-cyan-100"
                    >
                      <TechLogo name={lang} />
                      <span>{lang}</span>
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="mt-5 flex items-center justify-between border-t border-white/10 pt-3 text-xs font-semibold text-slate-200">
              <span>{project.category}</span>
              <span className="text-cyan-300 group-hover:underline">
                Tap for Full Details →
              </span>
            </div>
          </Link>
        ))}
      </section>
    </motion.div>
  );
}
