import { useState } from 'react';
import { motion } from 'framer-motion';
import { Code2 } from 'lucide-react';
import { RESUME } from '../data/resume';

export function LanguagesPage() {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');

  const categories = ['All', ...RESUME.competencies.map((c) => c.category)];
  const visibleGroups =
    selectedCategory === 'All'
      ? RESUME.competencies
      : RESUME.competencies.filter((c) => c.category === selectedCategory);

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
            <Code2 className="h-5 w-5 text-emerald-300" />
          </div>
          <div>
            <h1 className="glass-rgb-text text-2xl font-extrabold sm:text-4xl">
              Work Languages &amp; Core Stack
            </h1>
            <p className="mt-1 text-sm text-slate-300">
              Languages, frameworks, databases, security standards, and IT infrastructure tools used in production.
            </p>
          </div>
        </div>

        {/* Filter Pills */}
        <div className="mt-6 flex flex-wrap gap-2">
          {categories.map((category) => (
            <button
              key={category}
              type="button"
              onClick={() => setSelectedCategory(category)}
              className={`cursor-pointer rounded-xl px-3.5 py-1.5 text-xs font-semibold transition ${
                selectedCategory === category
                  ? 'glass-pill border-cyan-300/50 text-white'
                  : 'bg-white/5 text-slate-300 hover:bg-white/10 hover:text-white'
              }`}
            >
              {category}
            </button>
          ))}
        </div>
      </section>

      <section className="grid gap-5 sm:grid-cols-2">
        {visibleGroups.map((group) => (
          <div
            key={group.category}
            className="glass-panel glass-panel-hover flex flex-col justify-between rounded-2xl p-6"
          >
            <div>
              <div className="flex items-center justify-between">
                <h2 className="text-base font-bold tracking-wide text-white uppercase">
                  {group.category}
                </h2>
                <span
                  className={`h-2 w-10 rounded-full bg-gradient-to-r ${group.accent}`}
                />
              </div>
              <p className="mt-2 text-xs leading-relaxed text-slate-300 sm:text-sm">
                {group.summary}
              </p>
            </div>

            <div className="mt-4 flex flex-wrap gap-2 border-t border-white/10 pt-4">
              {group.items.map((item) => (
                <span
                  key={item}
                  className="glass-pill rounded-lg px-3 py-1.5 font-mono text-xs font-medium text-slate-100"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>
        ))}
      </section>
    </motion.div>
  );
}
