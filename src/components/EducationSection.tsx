import { motion } from 'framer-motion';
import { GraduationCap } from 'lucide-react';
import { EDUCATION } from '../data/portfolio';
import { MOTION_EASE, Reveal } from './MotionPrimitives';

export function EducationSection() {
  return (
    <section
      id="education"
      className="relative py-24 sm:py-32 bg-[#070B14] border-t border-white/[0.06]"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_50%_40%_at_22%_60%,rgba(22,119,255,0.08),transparent_72%)]"
      />

      <div className="relative mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal className="max-w-2xl mb-14">
          <p className="text-sm font-medium text-[#00D9FF] tracking-wide mb-3">
            04. Academic Path
          </p>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.75rem] font-bold tracking-[-0.025em] text-white leading-[1.12] mb-4">
            Education
          </h2>
          <p className="text-[15px] sm:text-base leading-[1.7] text-[#A8B3C5]">
            Building strong theoretical and practical foundations in cybersecurity and computing.
          </p>
        </Reveal>

        {/* Animated Timeline */}
        <div className="relative pl-8 sm:pl-12 max-w-4xl">
          {/* Animated Vertical Timeline Rail */}
          <motion.div
            aria-hidden="true"
            initial={{ scaleY: 0 }}
            whileInView={{ scaleY: 1 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.85, ease: MOTION_EASE }}
            style={{ transformOrigin: 'top' }}
            className="absolute left-[11px] sm:left-[15px] top-2 bottom-2 w-px bg-gradient-to-b from-[#00D9FF] via-[#1677FF]/60 to-white/10"
          />

          <div className="space-y-8">
            {EDUCATION.map((item, idx) => (
              <Reveal key={item.id} delay={0.12 + idx * 0.1} className="relative">
                {/* Timeline Node Marker */}
                <span
                  aria-hidden="true"
                  className="absolute -left-8 sm:-left-12 top-7 flex items-center justify-center w-6 h-6 sm:w-8 sm:h-8 rounded-full bg-[#05070B] border border-[#00D9FF]/60 shadow-[0_0_20px_rgba(0,217,255,0.28)]"
                >
                  <GraduationCap className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#00D9FF]" />
                </span>

                <article className="glass-card-surface rounded-2xl p-7 sm:p-9 transition-colors duration-300">
                  <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 mb-3">
                    <h3 className="font-display text-2xl sm:text-[1.7rem] font-bold tracking-[-0.02em] text-white">
                      {item.institution}
                    </h3>
                    <span className="text-xs font-medium text-[#00D9FF] whitespace-nowrap">
                      {item.status}
                    </span>
                  </div>

                  <p className="text-base sm:text-lg font-medium text-[#DCE5F5] mb-4">
                    {item.degree}
                  </p>

                  <p className="text-[15px] leading-[1.72] text-[#A8B3C5] max-w-[64ch] mb-6">
                    {item.summary}
                  </p>

                  <div className="pt-5 border-t border-white/[0.08]">
                    <p className="text-xs text-[#7C889C] mb-2">Areas of Study</p>
                    <p className="text-sm text-[#DCE5F5] leading-relaxed">
                      {item.focusAreas.map((area, areaIdx) => (
                        <span key={area}>
                          {area}
                          {areaIdx < item.focusAreas.length - 1 && (
                            <span aria-hidden="true" className="mx-2 text-[#1677FF]">
                              ·
                            </span>
                          )}
                        </span>
                      ))}
                    </p>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
