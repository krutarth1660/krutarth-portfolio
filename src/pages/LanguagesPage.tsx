import { useState } from 'react';
import { motion } from 'framer-motion';
import { Code2, Search } from 'lucide-react';
import { RESUME } from '../data/resume';
import { TechLogo } from '../components/ui/TechLogo';

export function LanguagesPage() {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [query, setQuery] = useState('');

  const categories = ['All', ...RESUME.competencies.map((c) => c.category)];
  const normalizedQuery = query.trim().toLowerCase();

  const visibleGroups = RESUME.competencies
    .filter((c) => selectedCategory === 'All' || c.category === selectedCategory)
    .map((group) => {
      if (!normalizedQuery) return group;
      const matchingItems = group.items.filter((item) =>
        item.toLowerCase().includes(normalizedQuery),
      );
      if (
        matchingItems.length > 0 ||
        group.category.toLowerCase().includes(normalizedQuery)
      ) {
        return {
          ...group,
          items: matchingItems.length > 0 ? matchingItems : group.items,
        };
      }
      return null;
    })
    .filter((g): g is NonNullable<typeof g> => g !== null);

  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      className="space-y-7"
    >
      <section className="glass-panel rounded-[2rem] p-7 sm:p-9">
        <div className="flex flex-col justify-between gap-5 md:flex-row md:items-center">
          <div className="flex items-start gap-3">
            <div className="glass-pill mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl">
              <Code2 className="h-5 w-5 text-emerald-300" />
            </div>
            <div>
              <h1 className="glass-rgb-text text-2xl font-extrabold sm:text-4xl">
                Work Languages &amp; Core Stack
              </h1>
              <p className="mt-1 text-sm text-slate-300">
                Every programming language, framework, database, security standard, and IT tool used in production.
              </p>
            </div>
          </div>

          {/* Search Input */}
          <div className="glass-pill flex items-center gap-2 rounded-xl px-3.5 py-2 md:w-64">
            <Search className="h-4 w-4 shrink-0 text-slate-400" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search language or tool..."
              className="w-full bg-transparent text-xs text-white placeholder-slate-400 outline-none sm:text-sm"
            />
          </div>
        </div>

        {/* Category Filter Pills */}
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

      {visibleGroups.length === 0 ? (
        <div className="glass-panel rounded-2xl p-8 text-center text-sm text-slate-300">
          No matching languages or tools found for &ldquo;{query}&rdquo;.
        </div>
      ) : (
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

              <div className="mt-4 flex flex-wrap gap-2.5 border-t border-white/10 pt-4">
                {group.items.map((item) => (
                  <div
                    key={item}
                    className="glass-pill flex items-center gap-2 rounded-xl px-3 py-2 font-mono text-xs font-medium text-slate-100"
                  >
                    <TechLogo name={item} size="sm" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </section>
      )}
    </motion.div>
  );
}
