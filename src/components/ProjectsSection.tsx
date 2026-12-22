import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, ExternalLink, FolderOpen, X } from 'lucide-react';
import { PROJECTS, type ProjectItem } from '../data/portfolio';
import { MOTION_EASE, Reveal, TiltCard } from './MotionPrimitives';

function ProjectCardImage({ project }: { project: ProjectItem }) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div className="w-full h-full flex flex-col items-center justify-center bg-[radial-gradient(circle_at_30%_25%,rgba(22,119,255,0.22),#0A1020_78%)] p-8 text-center">
        <FolderOpen className="w-10 h-10 text-[#00D9FF] mb-3" />
        <p className="text-base font-display font-semibold text-white">{project.title}</p>
        <p className="text-xs text-[#A1ACBE] mt-1">{project.category}</p>
      </div>
    );
  }

  return (
    <img
      src={project.image}
      alt={project.imageAlt}
      referrerPolicy="no-referrer"
      loading="lazy"
      onError={() => setFailed(true)}
      className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.05]"
    />
  );
}

export function ProjectsSection() {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  useEffect(() => {
    if (!selectedProject) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedProject(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedProject]);

  return (
    <section
      id="projects"
      className="relative py-24 sm:py-32 bg-[#05070B] border-t border-white/[0.06]"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_60%_45%_at_50%_60%,rgba(22,119,255,0.08),transparent_72%)]"
      />

      <div className="relative mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-[#00D9FF] tracking-wide mb-3">
              03. Selected Work
            </p>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.75rem] font-bold tracking-[-0.025em] text-white leading-[1.12] mb-4">
              Featured Projects
            </h2>
            <p className="text-[15px] sm:text-base leading-[1.7] text-[#A8B3C5]">
              Practical web applications, AI-powered explorations, and ongoing cybersecurity study.
            </p>
          </div>
          <p className="text-xs text-[#7C889C] tabular-nums whitespace-nowrap">
            {PROJECTS.length} items showcased
          </p>
        </Reveal>

        <div className="space-y-8">
          {PROJECTS.map((project, idx) => {
            const isPrimary = idx < 2;

            return (
              <Reveal key={project.id} delay={idx * 0.08}>
                <TiltCard maxTilt={2.2} className="rounded-2xl">
                  <article className="glass-card-surface rounded-2xl overflow-hidden transition-all duration-300 group grid grid-cols-1 lg:grid-cols-12 items-stretch">
                    {/* Visual Preview */}
                    <div
                      className={`relative overflow-hidden bg-[#0A1020] aspect-[16/10] lg:aspect-auto ${
                        isPrimary ? 'lg:col-span-7' : 'lg:col-span-5'
                      } ${idx % 2 === 1 ? 'lg:order-2' : ''}`}
                    >
                      <div className="w-full h-full min-h-[240px] sm:min-h-[320px] lg:min-h-[360px]">
                        <ProjectCardImage project={project} />
                      </div>
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#05070B]/60 via-transparent to-transparent"
                      />
                    </div>

                    {/* Details Column */}
                    <div
                      className={`p-7 sm:p-9 lg:p-11 flex flex-col justify-between ${
                        isPrimary ? 'lg:col-span-5' : 'lg:col-span-7'
                      } ${idx % 2 === 1 ? 'lg:order-1' : ''}`}
                    >
                      <div>
                        {/* Quiet unboxed metadata header */}
                        <div className="flex items-center gap-2.5 text-xs text-[#A1ACBE] mb-4">
                          <span className="font-mono text-[#00D9FF] tabular-nums">
                            {project.index}
                          </span>
                          <span aria-hidden="true" className="text-white/25">
                            ·
                          </span>
                          <span>{project.category}</span>
                        </div>

                        <h3 className="font-display text-2xl sm:text-3xl font-bold tracking-[-0.02em] text-white mb-4 group-hover:text-[#D9EFFF] transition-colors">
                          {project.title}
                        </h3>

                        <p className="text-[15px] leading-[1.72] text-[#A8B3C5] mb-7">
                          {project.description}
                        </p>

                        {/* Clean unboxed technology / topic list with typographic separators */}
                        <div className="mb-8">
                          <p className="text-xs text-[#7C889C] mb-2">{project.tagsLabel}</p>
                          <p className="text-sm text-[#DCE5F5] leading-relaxed">
                            {project.tags.map((tag, tagIdx) => (
                              <span key={tag}>
                                {tag}
                                {tagIdx < project.tags.length - 1 && (
                                  <span aria-hidden="true" className="mx-2 text-[#1677FF]">
                                    ·
                                  </span>
                                )}
                              </span>
                            ))}
                          </p>
                        </div>
                      </div>

                      {/* Actions */}
                      <div className="flex flex-wrap items-center gap-4 pt-6 border-t border-white/[0.08]">
                        {project.liveUrl ? (
                          <a
                            href={project.liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="group/btn inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#1677FF] text-white text-sm font-semibold hover:bg-[#2381FF] active:scale-[0.98] transition-all duration-200 shadow-[0_6px_24px_rgba(22,119,255,0.28)] whitespace-nowrap"
                          >
                            <span>View Live Project</span>
                            <ExternalLink className="w-4 h-4 transition-transform duration-200 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5" />
                          </a>
                        ) : (
                          <button
                            type="button"
                            onClick={() => setSelectedProject(project)}
                            className="group/btn inline-flex items-center gap-2 px-5 py-2.5 rounded-xl border border-[#1677FF]/45 bg-[#1677FF]/10 text-white text-sm font-medium hover:bg-[#1677FF]/20 hover:border-[#00D9FF]/60 active:scale-[0.98] transition-all duration-200 whitespace-nowrap"
                          >
                            <span>Explore Focus Areas</span>
                            <ArrowUpRight className="w-4 h-4 text-[#00D9FF] transition-transform duration-200 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5" />
                          </button>
                        )}

                        {project.liveUrl && (
                          <button
                            type="button"
                            onClick={() => setSelectedProject(project)}
                            className="text-sm font-medium text-[#A1ACBE] hover:text-white transition-colors underline underline-offset-4 decoration-white/20 hover:decoration-[#00D9FF] whitespace-nowrap"
                          >
                            Project Details
                          </button>
                        )}
                      </div>
                    </div>
                  </article>
                </TiltCard>
              </Reveal>
            );
          })}
        </div>
      </div>

      {/* Project Detail Lightbox / Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            onClick={() => setSelectedProject(null)}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#020408]/82"
            style={{ backdropFilter: 'blur(8px)', WebkitBackdropFilter: 'blur(8px)' }}
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              transition={{ duration: 0.28, ease: MOTION_EASE }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-2xl rounded-2xl border border-white/[0.12] bg-[#0A1020] overflow-hidden shadow-[0_28px_80px_rgba(0,0,0,0.65)] max-h-[90vh] overflow-y-auto"
            >
              <div className="relative aspect-[16/9] bg-[#05070B]">
                <ProjectCardImage project={selectedProject} />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0A1020] via-transparent to-transparent"
                />
                <button
                  type="button"
                  onClick={() => setSelectedProject(null)}
                  aria-label="Close project details"
                  className="absolute top-4 right-4 inline-flex items-center justify-center w-10 h-10 rounded-full bg-[#05070B]/80 border border-white/15 text-white hover:border-[#00D9FF]/60 hover:text-[#00D9FF] transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="p-6 sm:p-8">
                <p className="text-xs text-[#00D9FF] mb-2">{selectedProject.category}</p>
                <h3
                  id="project-modal-title"
                  className="font-display text-2xl sm:text-3xl font-bold text-white mb-4"
                >
                  {selectedProject.title}
                </h3>
                <p className="text-[15px] leading-[1.72] text-[#C2CCE0] mb-4">
                  {selectedProject.description}
                </p>
                <p className="text-sm leading-[1.7] text-[#98A4B8] mb-6">
                  {selectedProject.extendedNote}
                </p>

                <div className="pt-5 border-t border-white/[0.08] mb-7">
                  <p className="text-xs text-[#7C889C] mb-2">{selectedProject.tagsLabel}</p>
                  <p className="text-sm text-white">
                    {selectedProject.tags.map((tag, tagIdx) => (
                      <span key={tag}>
                        {tag}
                        {tagIdx < selectedProject.tags.length - 1 && (
                          <span aria-hidden="true" className="mx-2 text-[#1677FF]">
                            ·
                          </span>
                        )}
                      </span>
                    ))}
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-3">
                  {selectedProject.liveUrl && (
                    <a
                      href={selectedProject.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#1677FF] text-white text-sm font-semibold hover:bg-[#2381FF] transition-colors whitespace-nowrap"
                    >
                      <span>View Live Project</span>
                      <ExternalLink className="w-4 h-4" />
                    </a>
                  )}
                  <button
                    type="button"
                    onClick={() => setSelectedProject(null)}
                    className="px-5 py-2.5 rounded-xl border border-white/15 text-sm font-medium text-[#C2CCE0] hover:text-white hover:border-white/30 transition-colors"
                  >
                    Close
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
