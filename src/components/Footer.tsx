import { Github, Linkedin } from 'lucide-react';
import { NAV_ITEMS, PERSONAL } from '../data/portfolio';

export function Footer() {
  const year = new Date().getFullYear();

  const handleScroll = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <footer className="bg-[#04060A] border-t border-white/[0.06] py-12">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-8 pb-8 border-b border-white/[0.06]">
          <div>
            <a
              href="#home"
              onClick={(e) => {
                e.preventDefault();
                handleScroll('home');
              }}
              className="font-display text-lg font-semibold tracking-tight text-white hover:text-[#00D9FF] transition-colors"
            >
              {PERSONAL.name}
            </a>
            <p className="text-sm text-[#8D99AD] mt-1.5">
              {PERSONAL.degree} · {PERSONAL.university}
            </p>
          </div>

          <nav aria-label="Footer navigation" className="flex flex-wrap items-center gap-x-6 gap-y-2">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleScroll(item.id);
                }}
                className="text-sm text-[#98A4B8] hover:text-white transition-colors"
              >
                {item.label}
              </a>
            ))}
            <a
              href="#contact"
              onClick={(e) => {
                e.preventDefault();
                handleScroll('contact');
              }}
              className="text-sm text-[#98A4B8] hover:text-white transition-colors"
            >
              Contact
            </a>
          </nav>

          <div className="flex items-center gap-3">
            <a
              href={PERSONAL.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub profile"
              className="inline-flex items-center justify-center w-9 h-9 rounded-lg border border-white/10 text-[#A1ACBE] hover:text-[#00D9FF] hover:border-[#1677FF]/55 transition-colors"
            >
              <Github className="w-4 h-4" />
            </a>
            <a
              href={PERSONAL.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn profile"
              className="inline-flex items-center justify-center w-9 h-9 rounded-lg border border-white/10 text-[#A1ACBE] hover:text-[#00D9FF] hover:border-[#1677FF]/55 transition-colors"
            >
              <Linkedin className="w-4 h-4" />
            </a>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 text-xs text-[#7C889C]">
          <p className="tabular-nums">
            © {year} {PERSONAL.name}. All rights reserved.
          </p>
          <p>{PERSONAL.tagline}</p>
        </div>
      </div>
    </footer>
  );
}
