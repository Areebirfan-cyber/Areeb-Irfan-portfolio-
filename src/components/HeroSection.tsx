import { motion } from 'framer-motion';
import { ArrowDownRight, ArrowRight, Github, Linkedin } from 'lucide-react';
import { PERSONAL } from '../data/portfolio';
import { HeroScene3D } from './HeroScene3D';
import { MagneticWrap, MOTION_EASE } from './MotionPrimitives';

export function HeroSection() {
  const headlineWords = ['Areeb', 'Irfan'];

  const handleScrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section
      id="home"
      className="relative min-h-[100svh] flex items-center overflow-hidden bg-[#05070B] pt-24 pb-16 sm:pt-28 sm:pb-20"
    >
      {/* Subtle animated digital grid backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden opacity-75"
      >
        <div className="absolute -inset-[64px] cyber-grid-surface cyber-grid-animated" />
      </div>

      {/* Controlled ambient holographic lighting */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_55%_48%_at_72%_48%,rgba(22,119,255,0.19),rgba(0,217,255,0.06)_45%,transparent_75%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-[#05070B] to-transparent z-10"
      />

      {/* Interactive 3D Hero Environment (full-bleed right-balanced layer) */}
      <div className="absolute inset-0 z-0 opacity-85 lg:opacity-100">
        <HeroScene3D />
      </div>

      {/* Subtle readability gradient behind text column */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[1] bg-gradient-to-r from-[#05070B]/92 via-[#05070B]/68 to-transparent lg:via-[#05070B]/48"
      />

      {/* Foreground Content */}
      <div className="relative z-10 mx-auto max-w-6xl w-full px-5 sm:px-8">
        <div className="max-w-2xl">
          {/* Unboxed identity kicker */}
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.05, ease: MOTION_EASE }}
            className="text-sm font-medium text-[#00D9FF] tracking-wide mb-4 flex items-center gap-2.5 flex-wrap"
          >
            <span>{PERSONAL.role}</span>
            <span aria-hidden="true" className="text-white/30">
              ·
            </span>
            <span className="text-[#A1ACBE] font-normal">
              {PERSONAL.degree}, {PERSONAL.university}
            </span>
          </motion.p>

          {/* Staggered Display Headline */}
          <h1 className="font-display font-bold tracking-[-0.03em] leading-[1.03] text-white text-[clamp(3rem,7.2vw,5.4rem)] mb-5">
            {headlineWords.map((word, idx) => (
              <span key={word} className="inline-block overflow-hidden mr-[0.22em] pb-1">
                <motion.span
                  className="inline-block"
                  initial={{ y: '105%', opacity: 0 }}
                  animate={{ y: '0%', opacity: 1 }}
                  transition={{
                    duration: 0.72,
                    delay: 0.12 + idx * 0.1,
                    ease: MOTION_EASE,
                  }}
                >
                  {word}
                </motion.span>
              </span>
            ))}
          </h1>

          {/* Tagline */}
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.3, ease: MOTION_EASE }}
            className="font-display text-lg sm:text-2xl font-medium leading-[1.35] text-transparent bg-clip-text bg-gradient-to-r from-white via-[#D5ECFF] to-[#00D9FF] mb-6 max-w-[34ch]"
          >
            {PERSONAL.tagline}
          </motion.p>

          {/* Supporting Description */}
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.42, ease: MOTION_EASE }}
            className="text-[15px] sm:text-base leading-[1.7] text-[#A8B3C5] max-w-[54ch] mb-9"
          >
            {PERSONAL.heroDescription}
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.54, ease: MOTION_EASE }}
            className="flex flex-wrap items-center gap-4 mb-10"
          >
            <MagneticWrap>
              <a
                href="#projects"
                onClick={(e) => {
                  e.preventDefault();
                  handleScrollTo('projects');
                }}
                className="group inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-[#1677FF] text-white text-sm font-semibold hover:bg-[#2381FF] active:scale-[0.98] transition-all duration-200 shadow-[0_10px_32px_rgba(22,119,255,0.34)] whitespace-nowrap"
              >
                <span>Explore My Work</span>
                <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5" />
              </a>
            </MagneticWrap>

            <a
              href="#contact"
              onClick={(e) => {
                e.preventDefault();
                handleScrollTo('contact');
              }}
              className="group inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl border border-white/15 bg-[#0A1020]/75 text-white text-sm font-medium hover:border-[#00D9FF]/50 hover:bg-[#0D162C]/90 active:scale-[0.98] transition-all duration-200 whitespace-nowrap"
            >
              <span>Let&apos;s Connect</span>
              <ArrowDownRight className="w-4 h-4 text-[#00D9FF] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
            </a>
          </motion.div>

          {/* Social Links */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.66, ease: MOTION_EASE }}
            className="flex items-center gap-5"
          >
            <a
              href={PERSONAL.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Areeb Irfan on GitHub"
              className="group inline-flex items-center gap-2 text-sm text-[#A1ACBE] hover:text-white transition-colors"
            >
              <span className="inline-flex items-center justify-center w-9 h-9 rounded-lg border border-white/10 bg-[#0A1020]/80 group-hover:border-[#1677FF]/60 group-hover:text-[#00D9FF] transition-colors">
                <Github className="w-4 h-4" />
              </span>
              <span>GitHub</span>
            </a>

            <a
              href={PERSONAL.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Areeb Irfan on LinkedIn"
              className="group inline-flex items-center gap-2 text-sm text-[#A1ACBE] hover:text-white transition-colors"
            >
              <span className="inline-flex items-center justify-center w-9 h-9 rounded-lg border border-white/10 bg-[#0A1020]/80 group-hover:border-[#1677FF]/60 group-hover:text-[#00D9FF] transition-colors">
                <Linkedin className="w-4 h-4" />
              </span>
              <span>LinkedIn</span>
            </a>
          </motion.div>
        </div>
      </div>

      {/* Subtle Scroll Cue */}
      <motion.a
        href="#about"
        onClick={(e) => {
          e.preventDefault();
          handleScrollTo('about');
        }}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.9, duration: 0.7 }}
        aria-label="Scroll to About Me section"
        className="hidden sm:flex absolute bottom-7 left-1/2 -translate-x-1/2 z-20 flex-col items-center gap-2 text-xs text-[#7C889C] hover:text-[#00D9FF] transition-colors"
      >
        <span>Scroll</span>
        <span className="w-px h-7 bg-gradient-to-b from-[#00D9FF]/65 to-transparent" />
      </motion.a>
    </section>
  );
}
