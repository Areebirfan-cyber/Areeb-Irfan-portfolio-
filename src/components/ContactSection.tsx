import React, { useState } from 'react';
import {
  AlertCircle,
  ArrowUpRight,
  Check,
  Copy,
  Github,
  Linkedin,
  Mail,
  Send,
} from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { PERSONAL } from '../data/portfolio';
import { MOTION_EASE, Reveal, TiltCard } from './MotionPrimitives';

const DIRECT_EMAIL = 'irfanareeb283@gmail.com';
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

interface FormErrors {
  name?: string;
  email?: string;
  message?: string;
}

async function copyTextSafely(text: string): Promise<boolean> {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    try {
      const textarea = document.createElement('textarea');
      textarea.value = text;
      textarea.setAttribute('readonly', '');
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      const ok = document.execCommand('copy');
      document.body.removeChild(textarea);
      return ok;
    } catch {
      return false;
    }
  }
}

export function ContactSection() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<FormErrors>({});
  const [submissionNotice, setSubmissionNotice] = useState<string | null>(null);
  const [draftCopied, setDraftCopied] = useState(false);
  const [emailCopied, setEmailCopied] = useState(false);
  const [emailCopyFailed, setEmailCopyFailed] = useState(false);

  const validate = (): FormErrors => {
    const next: FormErrors = {};
    if (!name.trim()) {
      next.name = 'Please enter your full name.';
    } else if (name.trim().length < 2) {
      next.name = 'Name should be at least 2 characters.';
    }

    if (!email.trim()) {
      next.email = 'Please enter your email address.';
    } else if (!EMAIL_PATTERN.test(email.trim())) {
      next.email = 'Please enter a valid email address.';
    }

    if (!message.trim()) {
      next.message = 'Please enter a message.';
    } else if (message.trim().length < 10) {
      next.message = 'Please write at least 10 characters so I have enough context.';
    }
    return next;
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);
    setDraftCopied(false);

    if (Object.keys(validationErrors).length > 0) {
      setSubmissionNotice(null);
      return;
    }

    // Honest behavior: no email backend or third-party form service is configured.
    setSubmissionNotice(
      'Direct form submission is not connected to a backend mail service yet. Your message was not sent automatically — open it in your email app, copy the draft, or connect directly on LinkedIn or GitHub.'
    );
  };

  const handleCopyDraft = async () => {
    const draft = `Name: ${name.trim()}\nEmail: ${email.trim()}\n\n${message.trim()}`;
    const ok = await copyTextSafely(draft);
    if (ok) {
      setDraftCopied(true);
      window.setTimeout(() => setDraftCopied(false), 3000);
    }
  };

  const handleCopyEmail = async (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    e.stopPropagation();
    const ok = await copyTextSafely(DIRECT_EMAIL);
    if (ok) {
      setEmailCopyFailed(false);
      setEmailCopied(true);
      window.setTimeout(() => setEmailCopied(false), 2600);
    } else {
      setEmailCopyFailed(true);
      window.setTimeout(() => setEmailCopyFailed(false), 3000);
    }
  };

  const clearFieldError = (field: keyof FormErrors) => {
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
    if (submissionNotice) {
      setSubmissionNotice(null);
    }
  };

  const mailtoDraftHref = `mailto:${DIRECT_EMAIL}?subject=${encodeURIComponent(
    `Portfolio inquiry from ${name.trim() || 'a visitor'}`
  )}&body=${encodeURIComponent(
    `Name: ${name.trim()}\nEmail: ${email.trim()}\n\n${message.trim()}`
  )}`;

  const cardBaseClasses =
    'relative h-full rounded-2xl border border-[#1677FF]/22 bg-[linear-gradient(180deg,rgba(12,22,44,0.8)_0%,rgba(6,10,20,0.92)_100%)] p-5 sm:p-6 shadow-[0_12px_36px_rgba(0,0,0,0.34),0_0_0_1px_rgba(22,119,255,0.04)] transition-all duration-300 hover:-translate-y-1 hover:border-[#1677FF]/55 hover:bg-[linear-gradient(180deg,rgba(16,29,58,0.88)_0%,rgba(8,14,28,0.95)_100%)] hover:shadow-[0_18px_46px_rgba(0,0,0,0.45),0_0_32px_rgba(22,119,255,0.18)]';

  return (
    <section
      id="contact"
      className="relative py-24 sm:py-32 bg-[#05070B] border-t border-white/[0.06] overflow-x-clip"
    >
      {/* Restrained futuristic ambient glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_58%_46%_at_76%_62%,rgba(22,119,255,0.13),rgba(0,217,255,0.04)_48%,transparent_76%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_44%_36%_at_18%_28%,rgba(0,217,255,0.06),transparent_72%)]"
      />

      <div className="relative mx-auto max-w-6xl px-5 sm:px-8">
        {/* Section Intro */}
        <Reveal className="max-w-2xl mb-12 sm:mb-14">
          <p className="text-sm font-medium text-[#00D9FF] tracking-wide mb-3">
            05. Get in Touch
          </p>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.75rem] font-bold tracking-[-0.025em] text-white leading-[1.12] mb-5">
            Let&apos;s Connect
          </h2>
          <p className="text-[15px] sm:text-base leading-[1.75] text-[#A8B3C5] max-w-[58ch]">
            Have a project idea, collaboration opportunity, or simply want to connect? Feel free to reach out. I&apos;m always interested in exploring new ideas, learning opportunities, and meaningful collaborations.
          </p>
        </Reveal>

        {/* Three Premium Contact Information Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-6 items-stretch mb-12 sm:mb-14">
          {/* LinkedIn Card */}
          <Reveal delay={0.05} className="h-full">
            <TiltCard maxTilt={3.5} className="rounded-2xl">
              <a
                href={PERSONAL.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Open Areeb Irfan LinkedIn profile in a new tab"
                className={`${cardBaseClasses} flex flex-col justify-between gap-6 group`}
              >
                <div className="flex items-start justify-between gap-3">
                  <span className="inline-flex items-center justify-center w-12 h-12 rounded-xl border border-[#1677FF]/32 bg-[#1677FF]/12 text-[#00D9FF] shadow-[0_0_24px_rgba(22,119,255,0.16)] transition-transform duration-300 group-hover:scale-105 group-hover:-translate-y-0.5">
                    <Linkedin className="w-5 h-5" />
                  </span>
                  <ArrowUpRight className="w-4 h-4 text-[#7C889C] transition-all duration-300 group-hover:text-[#00D9FF] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 shrink-0" />
                </div>

                <div className="min-w-0">
                  <p className="text-xs font-medium text-[#7C889C] mb-1.5">LinkedIn</p>
                  <p className="text-[15px] font-semibold text-white group-hover:text-[#E6F4FF] transition-colors truncate">
                    in/areeb-irfan-84069231b
                  </p>
                </div>
              </a>
            </TiltCard>
          </Reveal>

          {/* GitHub Card */}
          <Reveal delay={0.11} className="h-full">
            <TiltCard maxTilt={3.5} className="rounded-2xl">
              <a
                href={PERSONAL.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Open Areeb Irfan GitHub profile in a new tab"
                className={`${cardBaseClasses} flex flex-col justify-between gap-6 group`}
              >
                <div className="flex items-start justify-between gap-3">
                  <span className="inline-flex items-center justify-center w-12 h-12 rounded-xl border border-[#1677FF]/32 bg-[#1677FF]/12 text-[#00D9FF] shadow-[0_0_24px_rgba(22,119,255,0.16)] transition-transform duration-300 group-hover:scale-105 group-hover:-translate-y-0.5">
                    <Github className="w-5 h-5" />
                  </span>
                  <ArrowUpRight className="w-4 h-4 text-[#7C889C] transition-all duration-300 group-hover:text-[#00D9FF] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 shrink-0" />
                </div>

                <div className="min-w-0">
                  <p className="text-xs font-medium text-[#7C889C] mb-1.5">GitHub</p>
                  <p className="text-[15px] font-semibold text-white group-hover:text-[#E6F4FF] transition-colors truncate">
                    github.com/Areebirfan-cyber
                  </p>
                </div>
              </a>
            </TiltCard>
          </Reveal>

          {/* Direct Email Card */}
          <Reveal delay={0.17} className="h-full">
            <TiltCard maxTilt={3.5} className="rounded-2xl">
              <div className={`${cardBaseClasses} flex flex-col justify-between gap-6 group`}>
                <a
                  href={`mailto:${DIRECT_EMAIL}`}
                  aria-label={`Send an email to ${DIRECT_EMAIL}`}
                  className="absolute inset-0 rounded-2xl z-0"
                />

                <div className="relative z-10 flex items-start justify-between gap-3 pointer-events-none">
                  <span className="inline-flex items-center justify-center w-12 h-12 rounded-xl border border-[#1677FF]/32 bg-[#1677FF]/12 text-[#00D9FF] shadow-[0_0_24px_rgba(22,119,255,0.16)] transition-transform duration-300 group-hover:scale-105 group-hover:-translate-y-0.5">
                    <Mail className="w-5 h-5" />
                  </span>

                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    aria-label="Copy email address"
                    title="Copy email address"
                    className="pointer-events-auto inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border border-white/[0.12] bg-[#050811]/80 text-xs font-medium text-[#A8B3C5] hover:text-white hover:border-[#00D9FF]/55 hover:bg-[#1677FF]/15 active:scale-95 transition-all duration-200 whitespace-nowrap"
                  >
                    {emailCopied ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-[#00D9FF]" />
                        <span className="text-[#00D9FF]">Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>

                <div className="relative z-10 min-w-0 flex items-end justify-between gap-2 pointer-events-none">
                  <div className="min-w-0">
                    <div className="flex items-center gap-2 mb-1.5">
                      <p className="text-xs font-medium text-[#7C889C]">Direct Email</p>
                      <AnimatePresence mode="wait">
                        {emailCopied && (
                          <motion.span
                            key="email-copied-toast"
                            initial={{ opacity: 0, y: 3 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -3 }}
                            transition={{ duration: 0.2, ease: MOTION_EASE }}
                            role="status"
                            className="text-xs font-medium text-[#00D9FF]"
                          >
                            Email copied!
                          </motion.span>
                        )}
                        {emailCopyFailed && (
                          <motion.span
                            key="email-copy-failed"
                            initial={{ opacity: 0, y: 3 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -3 }}
                            transition={{ duration: 0.2, ease: MOTION_EASE }}
                            role="status"
                            className="text-xs font-medium text-rose-300"
                          >
                            Copy failed
                          </motion.span>
                        )}
                      </AnimatePresence>
                    </div>
                    <p className="text-[15px] font-semibold text-white group-hover:text-[#E6F4FF] transition-colors truncate">
                      {DIRECT_EMAIL}
                    </p>
                  </div>
                  <ArrowUpRight className="w-4 h-4 text-[#7C889C] transition-all duration-300 group-hover:text-[#00D9FF] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 shrink-0 mb-0.5" />
                </div>
              </div>
            </TiltCard>
          </Reveal>
        </div>

        {/* Contact Form */}
        <Reveal delay={0.18}>
          <form
            onSubmit={handleSubmit}
            noValidate
            className="rounded-2xl border border-[#1677FF]/18 bg-[linear-gradient(180deg,rgba(10,17,34,0.82)_0%,rgba(5,9,18,0.92)_100%)] p-7 sm:p-10 shadow-[0_20px_60px_rgba(0,0,0,0.4)] space-y-6"
          >
            <div className="pb-5 border-b border-white/[0.07]">
              <h3 className="font-display text-xl sm:text-2xl font-semibold text-white tracking-[-0.015em]">
                Send a Message
              </h3>
              <p className="text-sm text-[#94A1B6] mt-1.5">
                Draft your note below to validate it, open it in your email app, or copy it for LinkedIn.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div>
                <label
                  htmlFor="contact-name"
                  className="block text-sm font-medium text-[#DCE5F5] mb-2"
                >
                  Full Name
                </label>
                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  autoComplete="name"
                  value={name}
                  onChange={(e) => {
                    setName(e.target.value);
                    clearFieldError('name');
                  }}
                  placeholder="Your full name"
                  aria-invalid={Boolean(errors.name)}
                  aria-describedby={errors.name ? 'contact-name-error' : undefined}
                  className={`w-full rounded-xl px-4 py-3.5 text-sm text-white placeholder-[#68758A] bg-[#04070E] border transition-all duration-200 focus:outline-none focus:ring-2 ${
                    errors.name
                      ? 'border-rose-400/75 focus:border-rose-400 focus:ring-rose-400/20'
                      : 'border-white/[0.12] hover:border-[#1677FF]/38 focus:border-[#00D9FF]/80 focus:ring-[#00D9FF]/18'
                  }`}
                />
                {errors.name && (
                  <p
                    id="contact-name-error"
                    role="alert"
                    className="mt-2 flex items-center gap-1.5 text-xs text-rose-300"
                  >
                    <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                    <span>{errors.name}</span>
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="contact-email"
                  className="block text-sm font-medium text-[#DCE5F5] mb-2"
                >
                  Email Address
                </label>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    clearFieldError('email');
                  }}
                  placeholder="you@example.com"
                  aria-invalid={Boolean(errors.email)}
                  aria-describedby={errors.email ? 'contact-email-error' : undefined}
                  className={`w-full rounded-xl px-4 py-3.5 text-sm text-white placeholder-[#68758A] bg-[#04070E] border transition-all duration-200 focus:outline-none focus:ring-2 ${
                    errors.email
                      ? 'border-rose-400/75 focus:border-rose-400 focus:ring-rose-400/20'
                      : 'border-white/[0.12] hover:border-[#1677FF]/38 focus:border-[#00D9FF]/80 focus:ring-[#00D9FF]/18'
                  }`}
                />
                {errors.email && (
                  <p
                    id="contact-email-error"
                    role="alert"
                    className="mt-2 flex items-center gap-1.5 text-xs text-rose-300"
                  >
                    <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                    <span>{errors.email}</span>
                  </p>
                )}
              </div>
            </div>

            <div>
              <label
                htmlFor="contact-message"
                className="block text-sm font-medium text-[#DCE5F5] mb-2"
              >
                Message
              </label>
              <textarea
                id="contact-message"
                name="message"
                rows={5}
                value={message}
                onChange={(e) => {
                  setMessage(e.target.value);
                  clearFieldError('message');
                }}
                placeholder="Share your project idea, collaboration opportunity, or question..."
                aria-invalid={Boolean(errors.message)}
                aria-describedby={errors.message ? 'contact-message-error' : undefined}
                className={`w-full rounded-xl px-4 py-3.5 text-sm text-white placeholder-[#68758A] bg-[#04070E] border transition-all duration-200 focus:outline-none focus:ring-2 resize-y ${
                  errors.message
                    ? 'border-rose-400/75 focus:border-rose-400 focus:ring-rose-400/20'
                    : 'border-white/[0.12] hover:border-[#1677FF]/38 focus:border-[#00D9FF]/80 focus:ring-[#00D9FF]/18'
                }`}
              />
              {errors.message && (
                <p
                  id="contact-message-error"
                  role="alert"
                  className="mt-2 flex items-center gap-1.5 text-xs text-rose-300"
                >
                  <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                  <span>{errors.message}</span>
                </p>
              )}
            </div>

            <AnimatePresence>
              {submissionNotice && (
                <motion.div
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.25, ease: MOTION_EASE }}
                  role="status"
                  className="rounded-xl border border-[#1677FF]/42 bg-[#1677FF]/10 p-4 sm:p-5 text-sm text-[#DCEBFA] space-y-3.5"
                >
                  <div className="flex items-start gap-2.5">
                    <AlertCircle className="w-4 h-4 text-[#00D9FF] mt-0.5 shrink-0" />
                    <p className="leading-relaxed">{submissionNotice}</p>
                  </div>
                  <div className="flex flex-wrap items-center gap-3 pl-6">
                    <a
                      href={mailtoDraftHref}
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#1677FF] hover:bg-[#2381FF] text-xs font-medium text-white transition-colors"
                    >
                      <Mail className="w-3.5 h-3.5" />
                      <span>Open in Email App</span>
                    </a>
                    <button
                      type="button"
                      onClick={handleCopyDraft}
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-white/[0.08] hover:bg-white/[0.14] text-xs font-medium text-white transition-colors"
                    >
                      {draftCopied ? (
                        <>
                          <Check className="w-3.5 h-3.5 text-[#00D9FF]" />
                          <span>Message copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5" />
                          <span>Copy draft</span>
                        </>
                      )}
                    </button>
                    <a
                      href={PERSONAL.linkedinUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs font-medium text-[#00D9FF] hover:text-white transition-colors underline underline-offset-4"
                    >
                      Message on LinkedIn
                    </a>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-2">
              <p className="text-xs text-[#7C889C]">
                Direct email:{' '}
                <a
                  href={`mailto:${DIRECT_EMAIL}`}
                  className="text-[#A8B3C5] hover:text-[#00D9FF] transition-colors underline underline-offset-4 decoration-white/15 hover:decoration-[#00D9FF]/50"
                >
                  {DIRECT_EMAIL}
                </a>
              </p>
              <button
                type="submit"
                className="group inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-[#1677FF] text-white text-sm font-semibold hover:bg-[#2381FF] active:scale-[0.98] transition-all duration-200 shadow-[0_8px_28px_rgba(22,119,255,0.34)] whitespace-nowrap shrink-0"
              >
                <span>Send Message</span>
                <Send className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </button>
            </div>
          </form>
        </Reveal>
      </div>
    </section>
  );
}
