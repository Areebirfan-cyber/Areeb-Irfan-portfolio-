import { Code2, Shield, Wrench } from 'lucide-react';
import { SKILL_CATEGORIES } from '../data/portfolio';
import { Reveal, TiltCard } from './MotionPrimitives';

const CATEGORY_ICONS = {
  cybersecurity: Shield,
  'web-development': Code2,
  'tools-technologies': Wrench,
} as const;

export function SkillsSection() {
  return (
    <section
      id="skills"
      className="relative py-24 sm:py-32 bg-[#070B14] border-t border-white/[0.06]"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_55%_40%_at_80%_20%,rgba(0,217,255,0.065),transparent_70%)]"
      />

      <div className="relative mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal className="max-w-2xl mb-14">
          <p className="text-sm font-medium text-[#00D9FF] tracking-wide mb-3">
            02. Capabilities
          </p>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.75rem] font-bold tracking-[-0.025em] text-white leading-[1.12] mb-4">
            Technical Skills
          </h2>
          <p className="text-[15px] sm:text-base leading-[1.7] text-[#A8B3C5]">
            Core areas I am actively studying and applying across academic coursework and practical web projects.
          </p>
        </Reveal>

        {/* Bento Grid Layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
          {SKILL_CATEGORIES.map((category, idx) => {
            const Icon = CATEGORY_ICONS[category.id as keyof typeof CATEGORY_ICONS] ?? Shield;
            const isWide = category.span === 'wide';

            return (
              <Reveal
                key={category.id}
                delay={idx * 0.08}
                className={isWide ? 'md:col-span-2' : 'md:col-span-1'}
              >
                <TiltCard maxTilt={3.2} className="rounded-2xl">
                  <article className="glass-card-surface h-full rounded-2xl p-7 sm:p-9 transition-all duration-300 flex flex-col justify-between group">
                    <div>
                      <div className="flex items-start justify-between gap-4 mb-6">
                        <div className="inline-flex items-center justify-center w-11 h-11 rounded-xl border border-[#1677FF]/28 bg-[#1677FF]/10 text-[#00D9FF] transition-transform duration-300 group-hover:scale-105">
                          <Icon className="w-5 h-5" />
                        </div>
                        <span className="font-mono text-xs text-[#7C889C] tabular-nums">
                          {category.index}
                        </span>
                      </div>

                      <h3 className="font-display text-xl sm:text-2xl font-semibold text-white tracking-[-0.015em] mb-3">
                        {category.title}
                      </h3>
                      <p className="text-sm sm:text-[15px] leading-[1.68] text-[#A1ACBE] max-w-[58ch] mb-8">
                        {category.description}
                      </p>
                    </div>

                    {/* Clean typographic grid without pill enclosures or invented percentages */}
                    <ul
                      className={`grid gap-x-8 gap-y-3.5 pt-6 border-t border-white/[0.08] ${
                        isWide ? 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-4' : 'grid-cols-1 sm:grid-cols-2'
                      }`}
                    >
                      {category.items.map((item) => (
                        <li
                          key={item}
                          className="text-sm text-[#E2EAF7] leading-snug py-1 border-b border-transparent group-hover:border-[#1677FF]/18 transition-colors duration-300"
                        >
                          {item}
                        </li>
                      ))}
                    </ul>
                  </article>
                </TiltCard>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
