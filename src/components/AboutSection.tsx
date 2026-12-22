import { useState } from 'react';
import { ShieldCheck } from 'lucide-react';
import { PERSONAL } from '../data/portfolio';
import { Reveal } from './MotionPrimitives';

function renderHighlightedParagraph(text: string) {
  const highlights = [
    'Areeb Irfan',
    'BS Cyber Security',
    'Superior University',
    'cybersecurity',
    'web development',
    'artificial intelligence',
    'digital security',
    'problem-solving abilities',
  ];

  const pattern = new RegExp(`(${highlights.join('|')})`, 'gi');
  const parts = text.split(pattern);

  return parts.map((part, idx) => {
    const isMatch = highlights.some((h) => h.toLowerCase() === part.toLowerCase());
    if (isMatch) {
      return (
        <span key={idx} className="text-white font-medium">
          {part}
        </span>
      );
    }
    return <span key={idx}>{part}</span>;
  });
}

export function AboutSection() {
  const [imgError, setImgError] = useState(false);

  return (
    <section
      id="about"
      className="relative py-24 sm:py-32 bg-[#05070B] border-t border-white/[0.06]"
    >
      {/* Subtle ambient glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_50%_45%_at_18%_45%,rgba(22,119,255,0.08),transparent_70%)]"
      />

      <div className="relative mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Narrative Column */}
          <div className="lg:col-span-7">
            <Reveal>
              <p className="text-sm font-medium text-[#00D9FF] tracking-wide mb-3">
                01. Profile
              </p>
              <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.75rem] font-bold tracking-[-0.025em] text-white leading-[1.12] mb-8">
                About Me
              </h2>
            </Reveal>

            <div className="space-y-5 text-[15px] sm:text-base leading-[1.78] text-[#A8B3C5] max-w-[62ch]">
              {PERSONAL.aboutParagraphs.map((paragraph, idx) => (
                <Reveal key={idx} delay={0.06 * (idx + 1)}>
                  <p>{renderHighlightedParagraph(paragraph)}</p>
                </Reveal>
              ))}
            </div>

            {/* Clean unboxed summary metadata strip */}
            <Reveal delay={0.34}>
              <div className="mt-10 pt-8 border-t border-white/[0.08] grid grid-cols-1 sm:grid-cols-3 gap-6">
                <div>
                  <p className="text-xs text-[#7C889C] mb-1">Academic Program</p>
                  <p className="text-sm font-medium text-white">{PERSONAL.degree}</p>
                </div>
                <div>
                  <p className="text-xs text-[#7C889C] mb-1">Institution</p>
                  <p className="text-sm font-medium text-white">{PERSONAL.university}</p>
                </div>
                <div>
                  <p className="text-xs text-[#7C889C] mb-1">Core Interests</p>
                  <p className="text-sm font-medium text-white">Security, Web, AI</p>
                </div>
              </div>
            </Reveal>
          </div>

          {/* Architectural Network Visual Column */}
          <div className="lg:col-span-5">
            <Reveal delay={0.14} y={24}>
              <figure className="relative overflow-hidden rounded-2xl border border-white/[0.1] bg-[#0A1020] aspect-[4/3] group">
                {!imgError ? (
                  <img
                    src={PERSONAL.aboutVisual}
                    alt="Dark anodized aluminum and smoked optical glass lattice with subtle blue and cyan rim lighting representing digital network architecture"
                    referrerPolicy="no-referrer"
                    loading="lazy"
                    onError={() => setImgError(true)}
                    className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                  />
                ) : (
                  <div className="w-full h-full flex flex-col items-center justify-center bg-[radial-gradient(circle_at_30%_25%,rgba(22,119,255,0.22),#0A1020_75%)] p-8 text-center">
                    <ShieldCheck className="w-10 h-10 text-[#00D9FF] mb-3" />
                    <p className="text-sm font-medium text-white">Digital Network Architecture</p>
                  </div>
                )}

                {/* Measured scrim for quiet caption */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#05070B]/85 via-[#05070B]/20 to-transparent"
                />

                <figcaption className="absolute inset-x-0 bottom-0 p-5 sm:p-6">
                  <p className="text-xs text-[#00D9FF] mb-1">Focus</p>
                  <p className="text-sm font-medium text-white leading-snug">
                    Understanding systems deeply to build and protect with intention.
                  </p>
                </figcaption>
              </figure>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
