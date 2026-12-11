import { useState } from 'react';
import { motion } from 'framer-motion';
import { Award, Briefcase, Code2, GraduationCap, Server } from 'lucide-react';
import { RESUME } from '../data/resume';

export function ExperiencePage() {
  const [codageTrackFilter, setCodageTrackFilter] = useState<'all' | 'software' | 'it'>('all');

  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      className="space-y-8"
    >
      <section className="glass-panel rounded-[2rem] p-7 sm:p-9">
        <div className="flex items-start gap-3">
          <div className="glass-pill mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl">
            <Briefcase className="h-5 w-5 text-amber-300" />
          </div>
          <div>
            <h1 className="glass-rgb-text text-2xl font-extrabold sm:text-4xl">
              Work Experience &amp; Education
            </h1>
            <p className="mt-1 text-sm text-slate-300">
              14+ months of enterprise software engineering, IT infrastructure operations, and Cyber Security academics.
            </p>
          </div>
        </div>
      </section>

      {/* Visual Experience Timeline */}
      <section className="relative flex flex-col gap-6 pl-4 sm:pl-7">
        <div className="absolute top-6 bottom-6 left-1.5 w-px bg-gradient-to-b from-cyan-400/70 via-purple-400/50 to-transparent sm:left-2.5" />

        {RESUME.experience.map((exp) => {
          const isCodage = exp.company === 'Codage Habitation';
          const visibleTracks = !isCodage
            ? exp.tracks
            : exp.tracks.filter((track) => {
                if (codageTrackFilter === 'all') return true;
                if (codageTrackFilter === 'software') return track.title === 'Software Development';
                return track.title === 'IT Support & Infrastructure';
              });

          return (
            <article
              key={exp.company}
              className="glass-panel relative rounded-[2rem] p-6 sm:p-8"
            >
              <span className="absolute top-8 -left-[1.2rem] h-3.5 w-3.5 rounded-full border-2 border-white/80 bg-cyan-400 shadow-[0_0_12px_rgba(34,211,238,0.8)] sm:-left-[1.55rem]" />

              <div className="flex flex-wrap items-start justify-between gap-3 border-b border-white/10 pb-5">
                <div>
                  <div className="flex flex-wrap items-center gap-2.5">
                    <h2 className="glass-rgb-text text-xl font-bold sm:text-2xl">
                      {exp.company}
                    </h2>
                    {exp.badge && (
                      <span className="glass-pill rounded-full px-3 py-0.5 text-xs font-semibold text-cyan-200">
                        {exp.badge}
                      </span>
                    )}
                  </div>
                  <p className="mt-1 text-sm font-medium text-slate-200 sm:text-base">
                    {exp.role}
                  </p>
                </div>

                <div className="text-left sm:text-right">
                  <div className="font-mono text-xs font-semibold text-cyan-200 sm:text-sm">
                    {exp.period}
                  </div>
                  <div className="mt-0.5 text-xs text-slate-400">{exp.location}</div>
                </div>
              </div>

              {exp.note && (
                <div className="glass-pill mt-4 inline-flex items-center gap-2 rounded-xl px-3.5 py-2 text-xs text-emerald-200">
                  <Award className="h-4 w-4 shrink-0 text-emerald-300" />
                  <span>{exp.note}</span>
                </div>
              )}

              {isCodage && (
                <div className="mt-4 flex flex-wrap gap-2">
                  {[
                    { id: 'all', label: 'All Responsibilities' },
                    { id: 'software', label: 'Software Development' },
                    { id: 'it', label: 'IT Support & Infrastructure' },
                  ].map((tab) => (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() =>
                        setCodageTrackFilter(tab.id as 'all' | 'software' | 'it')
                      }
                      className={`cursor-pointer rounded-xl px-3 py-1.5 text-xs font-semibold transition ${
                        codageTrackFilter === tab.id
                          ? 'glass-pill border-cyan-300/50 text-white'
                          : 'bg-white/5 text-slate-300 hover:bg-white/10 hover:text-white'
                      }`}
                    >
                      {tab.label}
                    </button>
                  ))}
                </div>
              )}

              <div className="mt-5 flex flex-col gap-6">
                {visibleTracks.map((track, tIdx) => (
                  <div key={tIdx} className="space-y-3">
                    {track.title && (
                      <div className="flex items-center gap-2 text-xs font-bold tracking-widest text-cyan-300 uppercase">
                        {track.title.includes('IT') ? (
                          <Server className="h-4 w-4" />
                        ) : (
                          <Code2 className="h-4 w-4" />
                        )}
                        <span>{track.title}</span>
                      </div>
                    )}

                    <ul className="space-y-2.5">
                      {track.bullets.map((bullet) => (
                        <li
                          key={bullet.label}
                          className="flex items-start gap-3 text-sm leading-relaxed text-slate-200/95"
                        >
                          <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-gradient-to-r from-cyan-300 to-purple-400" />
                          <span>
                            <strong className="font-semibold text-white">
                              {bullet.label}:
                            </strong>{' '}
                            {bullet.detail}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </article>
          );
        })}
      </section>

      {/* Education */}
      <section className="space-y-4">
        <div className="flex items-center gap-3 px-1">
          <div className="glass-pill flex h-9 w-9 items-center justify-center rounded-xl">
            <GraduationCap className="h-5 w-5 text-sky-300" />
          </div>
          <h2 className="text-xl font-bold text-white sm:text-2xl">Education</h2>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          {RESUME.education.map((edu) => (
            <div
              key={edu.institution}
              className="glass-panel glass-panel-hover rounded-2xl p-6"
            >
              <div className="flex flex-wrap items-start justify-between gap-2">
                <div>
                  <h3 className="text-lg font-bold text-white">
                    {edu.institution}
                  </h3>
                  <p className="mt-1 text-sm font-medium text-cyan-200">
                    {edu.degree}
                  </p>
                </div>
                <div className="text-right">
                  <div className="font-mono text-xs text-slate-300">
                    {edu.period}
                  </div>
                  <div className="mt-1 inline-block rounded-lg bg-white/10 px-2.5 py-0.5 font-mono text-xs font-semibold text-emerald-200">
                    {edu.score}
                  </div>
                </div>
              </div>

              {edu.coursework && (
                <div className="mt-4 border-t border-white/10 pt-4">
                  <div className="mb-2 text-xs font-semibold tracking-wider text-slate-300 uppercase">
                    Relevant Coursework
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {edu.coursework.map((course) => (
                      <span
                        key={course}
                        className="glass-pill rounded-lg px-2.5 py-1 text-xs text-slate-200"
                      >
                        {course}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      </section>
    </motion.div>
  );
}
