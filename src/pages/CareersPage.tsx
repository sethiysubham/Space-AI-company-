import { useState, useRef, type FormEvent, type ChangeEvent } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, CheckCircle2, FileText, Upload, X } from 'lucide-react';
import { CAREER_OPPORTUNITIES, type CareerOpportunity } from '../data/siteContent.ts';

interface ApplicationFormState {
  fullName: string;
  email: string;
  phone: string;
  portfolioUrl: string;
  coverNote: string;
}

const INITIAL_FORM: ApplicationFormState = {
  fullName: '',
  email: '',
  phone: '',
  portfolioUrl: '',
  coverNote: '',
};

const MAX_FILE_BYTES = 5 * 1024 * 1024;
const ALLOWED_EXT = ['.pdf', '.doc', '.docx'];

export function CareersPage() {
  const [selectedRole, setSelectedRole] = useState<CareerOpportunity | null>(null);
  const [form, setForm] = useState<ApplicationFormState>(INITIAL_FORM);
  const [resumeFile, setResumeFile] = useState<File | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [submittedRefId, setSubmittedRefId] = useState('');
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const openModal = (role: CareerOpportunity) => {
    setSelectedRole(role);
    setForm(INITIAL_FORM);
    setResumeFile(null);
    setErrorMsg('');
    setSubmittedRefId('');
  };

  const closeModal = () => {
    if (submitting) return;
    setSelectedRole(null);
    setErrorMsg('');
    setSubmittedRefId('');
  };

  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    setErrorMsg('');
    const file = e.target.files?.[0];
    if (!file) {
      setResumeFile(null);
      return;
    }
    const lowerName = file.name.toLowerCase();
    const validExt = ALLOWED_EXT.some((ext) => lowerName.endsWith(ext));
    if (!validExt) {
      setErrorMsg('Please choose a PDF, DOC, or DOCX resume file.');
      setResumeFile(null);
      e.target.value = '';
      return;
    }
    if (file.size > MAX_FILE_BYTES) {
      setErrorMsg('Resume file must be 5 MB or smaller.');
      setResumeFile(null);
      e.target.value = '';
      return;
    }
    setResumeFile(file);
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!selectedRole) return;
    setErrorMsg('');

    if (form.fullName.trim().length < 2) {
      setErrorMsg('Please enter your full name.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      setErrorMsg('Please enter a valid email address.');
      return;
    }
    if (!/^[+0-9()\s-]{7,30}$/.test(form.phone.trim())) {
      setErrorMsg('Please enter a valid phone number.');
      return;
    }
    if (form.portfolioUrl.trim()) {
      try {
        const parsed = new URL(form.portfolioUrl.trim());
        if (parsed.protocol !== 'https:' && parsed.protocol !== 'http:') {
          setErrorMsg('Portfolio URL must begin with https:// or http://.');
          return;
        }
      } catch {
        setErrorMsg('Enter a valid portfolio or LinkedIn URL.');
        return;
      }
    }
    if (form.coverNote.trim().length < 20) {
      setErrorMsg('Please write a brief introduction (at least 20 characters).');
      return;
    }
    if (!resumeFile) {
      setErrorMsg('Please attach your resume (PDF, DOC, or DOCX).');
      return;
    }

    const payload = new FormData();
    payload.append('roleTitle', selectedRole.title);
    payload.append('fullName', form.fullName.trim());
    payload.append('email', form.email.trim());
    payload.append('phone', form.phone.trim());
    payload.append('portfolioUrl', form.portfolioUrl.trim());
    payload.append('coverNote', form.coverNote.trim());
    payload.append('resume', resumeFile);

    setSubmitting(true);
    try {
      const res = await fetch('/api/careers/apply', {
        method: 'POST',
        body: payload,
      });
      const data = (await res.json().catch(() => ({}))) as {
        ok?: boolean;
        referenceId?: string;
        error?: string;
      };
      if (!res.ok) {
        setErrorMsg(data.error || 'Could not submit your application. Please try again.');
        return;
      }
      setSubmittedRefId(data.referenceId || 'RECEIVED');
      setForm(INITIAL_FORM);
      setResumeFile(null);
      if (fileInputRef.current) fileInputRef.current.value = '';
    } catch {
      setErrorMsg('Network error while submitting your application. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="pt-16">
      <section className="atmospheric-glow border-b border-white/10 bg-[#050811] py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="max-w-3xl space-y-5"
          >
            <p className="font-[var(--font-mono)] text-xs tracking-[0.16em] text-sky-400">
              CAREERS &amp; TALENT
            </p>
            <h1 className="text-4xl font-semibold tracking-tight text-white sm:text-5xl">
              Join our future research and engineering talent network.
            </h1>
            <p className="text-base leading-relaxed text-slate-300 sm:text-lg">
              The opportunity categories listed below are illustrative sample profiles representing
              the disciplines relevant to Space Robotech Services. They do not represent confirmed
              active vacancies until officially announced.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="bg-[#070b16] py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-5">
          {CAREER_OPPORTUNITIES.map((role) => (
            <article
              key={role.id}
              className="glass-panel rounded-2xl p-6 sm:p-8 transition-colors hover:border-sky-400/35"
            >
              <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-start">
                <div className="max-w-3xl space-y-3">
                  <p className="text-xs text-slate-400">
                    <span className="text-sky-400">{role.department}</span>
                    <span className="mx-2 text-slate-600" aria-hidden="true">·</span>
                    <span>{role.track}</span>
                  </p>
                  <h2 className="text-2xl font-semibold text-white">{role.title}</h2>
                  <p className="text-sm leading-relaxed text-slate-300 sm:text-base">
                    {role.description}
                  </p>

                  <div className="grid grid-cols-1 gap-4 pt-2 sm:grid-cols-2">
                    <div className="space-y-1">
                      <h3 className="text-xs font-semibold text-slate-200">Core Skills</h3>
                      <p className="font-[var(--font-mono)] text-xs leading-relaxed text-slate-400">
                        {role.requiredSkills.join(' · ')}
                      </p>
                    </div>
                    <div className="space-y-1">
                      <h3 className="text-xs font-semibold text-slate-200">Eligibility</h3>
                      <p className="text-xs leading-relaxed text-slate-400">{role.eligibility}</p>
                    </div>
                  </div>
                </div>

                <div className="shrink-0 lg:pt-2">
                  <button
                    type="button"
                    onClick={() => openModal(role)}
                    className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-blue-500 whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    Apply Now
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Resume Submission Modal */}
      <AnimatePresence>
        {selectedRole && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            className="fixed inset-0 z-[80] flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm sm:p-6"
            onClick={closeModal}
            role="dialog"
            aria-modal="true"
            aria-labelledby="career-modal-title"
          >
            <motion.div
              initial={{ opacity: 0, y: 18, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.98 }}
              transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
              className="relative max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-2xl border border-white/15 bg-[#090f1f] p-6 sm:p-8 shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                onClick={closeModal}
                disabled={submitting}
                className="absolute top-4 right-4 inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/15 text-slate-300 transition-colors hover:bg-white/10 disabled:opacity-50 cursor-pointer"
                aria-label="Close application form"
              >
                <X className="h-4 w-4" />
              </button>

              <div className="space-y-1.5 pr-8">
                <p className="text-xs text-sky-400">
                  {selectedRole.department} · {selectedRole.track}
                </p>
                <h3 id="career-modal-title" className="text-2xl font-semibold text-white">
                  Submit Resume — {selectedRole.title}
                </h3>
              </div>

              {submittedRefId ? (
                <div className="mt-8 space-y-5 rounded-xl border border-emerald-500/30 bg-emerald-500/10 p-6 text-center">
                  <CheckCircle2 className="mx-auto h-10 w-10 text-emerald-400" />
                  <div className="space-y-1">
                    <h4 className="text-lg font-semibold text-white">Application Received</h4>
                    <p className="text-sm text-slate-300">
                      Your profile and resume have been logged for future review.
                    </p>
                    <p className="pt-2 font-[var(--font-mono)] text-xs text-emerald-300">
                      Reference ID: {submittedRefId}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={closeModal}
                    className="rounded-lg bg-white/10 px-5 py-2 text-sm font-medium text-white transition-colors hover:bg-white/15 cursor-pointer"
                  >
                    Close
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="mt-6 space-y-4" noValidate>
                  {errorMsg && (
                    <div
                      role="alert"
                      className="rounded-lg border border-rose-500/40 bg-rose-500/10 px-4 py-3 text-sm text-rose-200"
                    >
                      {errorMsg}
                    </div>
                  )}

                  <div>
                    <label htmlFor="career-name" className="mb-1.5 block text-xs font-medium text-slate-300">
                      Full Name
                    </label>
                    <input
                      id="career-name"
                      type="text"
                      required
                      value={form.fullName}
                      onChange={(e) => setForm((f) => ({ ...f, fullName: e.target.value }))}
                      placeholder="Your full name"
                      className="w-full rounded-lg border border-white/15 bg-[#050811] px-3.5 py-2.5 text-sm text-white placeholder-slate-500 focus:border-sky-400 focus:outline-none"
                    />
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label htmlFor="career-email" className="mb-1.5 block text-xs font-medium text-slate-300">
                        Email Address
                      </label>
                      <input
                        id="career-email"
                        type="email"
                        required
                        value={form.email}
                        onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
                        placeholder="you@example.com"
                        className="w-full rounded-lg border border-white/15 bg-[#050811] px-3.5 py-2.5 text-sm text-white placeholder-slate-500 focus:border-sky-400 focus:outline-none"
                      />
                    </div>
                    <div>
                      <label htmlFor="career-phone" className="mb-1.5 block text-xs font-medium text-slate-300">
                        Phone Number
                      </label>
                      <input
                        id="career-phone"
                        type="tel"
                        required
                        value={form.phone}
                        onChange={(e) => setForm((f) => ({ ...f, phone: e.target.value }))}
                        placeholder="+1 555 000 0000"
                        className="w-full rounded-lg border border-white/15 bg-[#050811] px-3.5 py-2.5 text-sm text-white placeholder-slate-500 focus:border-sky-400 focus:outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="career-portfolio" className="mb-1.5 block text-xs font-medium text-slate-300">
                      GitHub, LinkedIn, or Portfolio URL (optional)
                    </label>
                    <input
                      id="career-portfolio"
                      type="url"
                      value={form.portfolioUrl}
                      onChange={(e) => setForm((f) => ({ ...f, portfolioUrl: e.target.value }))}
                      placeholder="https://github.com/username"
                      className="w-full rounded-lg border border-white/15 bg-[#050811] px-3.5 py-2.5 text-sm text-white placeholder-slate-500 focus:border-sky-400 focus:outline-none"
                    />
                  </div>

                  <div>
                    <label htmlFor="career-note" className="mb-1.5 block text-xs font-medium text-slate-300">
                      Brief Introduction
                    </label>
                    <textarea
                      id="career-note"
                      rows={3}
                      required
                      value={form.coverNote}
                      onChange={(e) => setForm((f) => ({ ...f, coverNote: e.target.value }))}
                      placeholder="Summarize your technical focus, research interests, or relevant projects..."
                      className="w-full resize-none rounded-lg border border-white/15 bg-[#050811] px-3.5 py-2.5 text-sm text-white placeholder-slate-500 focus:border-sky-400 focus:outline-none"
                    />
                  </div>

                  <div>
                    <label htmlFor="career-resume" className="mb-1.5 block text-xs font-medium text-slate-300">
                      Resume (PDF, DOC, DOCX — max 5 MB)
                    </label>
                    <div className="flex items-center gap-3 rounded-lg border border-dashed border-white/20 bg-[#050811] p-3.5">
                      {resumeFile ? (
                        <FileText className="h-5 w-5 shrink-0 text-sky-400" />
                      ) : (
                        <Upload className="h-5 w-5 shrink-0 text-slate-400" />
                      )}
                      <div className="min-w-0 flex-1">
                        <p className="truncate text-xs text-slate-200">
                          {resumeFile ? resumeFile.name : 'Select a resume document'}
                        </p>
                        {resumeFile && (
                          <p className="font-[var(--font-mono)] text-[11px] text-slate-500">
                            {(resumeFile.size / 1024).toFixed(1)} KB
                          </p>
                        )}
                      </div>
                      <button
                        type="button"
                        onClick={() => fileInputRef.current?.click()}
                        className="rounded-md border border-white/15 bg-white/5 px-3 py-1.5 text-xs font-medium text-white transition-colors hover:bg-white/10 whitespace-nowrap shrink-0 cursor-pointer"
                      >
                        {resumeFile ? 'Change' : 'Browse'}
                      </button>
                      <input
                        ref={fileInputRef}
                        id="career-resume"
                        type="file"
                        accept=".pdf,.doc,.docx"
                        onChange={handleFileChange}
                        className="sr-only"
                      />
                    </div>
                  </div>

                  <div className="flex items-center justify-end gap-3 pt-2">
                    <button
                      type="button"
                      onClick={closeModal}
                      disabled={submitting}
                      className="rounded-lg border border-white/15 px-4 py-2.5 text-sm font-medium text-slate-300 transition-colors hover:bg-white/5 disabled:opacity-50 cursor-pointer"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      disabled={submitting}
                      className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-blue-500 disabled:opacity-60 cursor-pointer"
                    >
                      {submitting ? 'Submitting...' : 'Submit Application'}
                    </button>
                  </div>
                </form>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
