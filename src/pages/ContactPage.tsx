import { useState, type FormEvent } from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2, Mail, MapPin, Phone, Send } from 'lucide-react';
import { COMPANY_INFO } from '../data/siteContent.ts';

interface ContactFormState {
  fullName: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
}

const INITIAL_STATE: ContactFormState = {
  fullName: '',
  email: '',
  phone: '',
  subject: '',
  message: '',
};

export function ContactPage() {
  const [form, setForm] = useState<ContactFormState>(INITIAL_STATE);
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [referenceId, setReferenceId] = useState('');

  const validateClient = (): Record<string, string> => {
    const errors: Record<string, string> = {};
    if (form.fullName.trim().length < 2) {
      errors.fullName = 'Full name must be at least 2 characters.';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      errors.email = 'Enter a valid email address.';
    }
    if (!/^[+0-9()\s-]{7,30}$/.test(form.phone.trim())) {
      errors.phone = 'Enter a valid phone number.';
    }
    if (form.subject.trim().length < 3) {
      errors.subject = 'Subject must be at least 3 characters.';
    }
    if (form.message.trim().length < 15) {
      errors.message = 'Message must be at least 15 characters.';
    }
    return errors;
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setErrorMsg('');
    setReferenceId('');

    const errors = validateClient();
    setFieldErrors(errors);
    if (Object.keys(errors).length > 0) {
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          fullName: form.fullName.trim(),
          email: form.email.trim(),
          phone: form.phone.trim(),
          subject: form.subject.trim(),
          message: form.message.trim(),
        }),
      });
      const data = (await res.json().catch(() => ({}))) as {
        ok?: boolean;
        referenceId?: string;
        error?: string;
        fieldErrors?: Record<string, string>;
      };

      if (!res.ok) {
        setErrorMsg(data.error || 'Unable to submit your enquiry. Please try again.');
        if (data.fieldErrors) setFieldErrors(data.fieldErrors);
        return;
      }

      setReferenceId(data.referenceId || 'RECEIVED');
      setForm(INITIAL_STATE);
      setFieldErrors({});
    } catch {
      setErrorMsg('Network error while sending your message. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  const updateField = (key: keyof ContactFormState, value: string) => {
    setForm((prev) => ({ ...prev, [key]: value }));
    if (fieldErrors[key]) {
      setFieldErrors((prev) => {
        const next = { ...prev };
        delete next[key];
        return next;
      });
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
              CONTACT US
            </p>
            <h1 className="text-4xl font-semibold tracking-tight text-white sm:text-5xl">
              Connect with Space Robotech Services.
            </h1>
            <p className="text-base leading-relaxed text-slate-300 sm:text-lg">
              Reach out for research discussions, technical partnerships, satellite data analytics
              concepts, or general business enquiries.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="bg-[#070b16] py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            {/* Contact Details Column */}
            <div className="lg:col-span-5 space-y-8">
              <div className="space-y-6 border-t border-white/12 pt-6">
                <div className="flex items-start gap-4">
                  <Mail className="mt-1 h-5 w-5 shrink-0 text-sky-400" strokeWidth={1.6} />
                  <div className="space-y-1">
                    <p className="text-xs font-medium text-slate-400">Business Enquiries</p>
                    <p className="text-base text-white break-all">{COMPANY_INFO.contactEmail}</p>
                    <p className="text-xs text-slate-500">Placeholder — update before launch</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <Phone className="mt-1 h-5 w-5 shrink-0 text-sky-400" strokeWidth={1.6} />
                  <div className="space-y-1">
                    <p className="text-xs font-medium text-slate-400">Company Phone</p>
                    <p className="font-[var(--font-mono)] text-base tabular-nums text-white">
                      {COMPANY_INFO.contactPhone}
                    </p>
                    <p className="text-xs text-slate-500">Placeholder — update before launch</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <MapPin className="mt-1 h-5 w-5 shrink-0 text-sky-400" strokeWidth={1.6} />
                  <div className="space-y-1">
                    <p className="text-xs font-medium text-slate-400">Office Address</p>
                    <p className="text-sm leading-relaxed text-slate-200">
                      {COMPANY_INFO.officeAddress}
                    </p>
                  </div>
                </div>
              </div>

              <div className="space-y-3 border-t border-white/12 pt-6">
                <p className="text-xs font-medium text-slate-400">Official Channels</p>
                <div className="flex flex-wrap items-center gap-5 text-sm font-medium text-slate-200">
                  <a
                    href={COMPANY_INFO.socialLinks.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="transition-colors hover:text-sky-400"
                  >
                    LinkedIn
                  </a>
                  <a
                    href={COMPANY_INFO.socialLinks.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="transition-colors hover:text-sky-400"
                  >
                    GitHub
                  </a>
                  <a
                    href={COMPANY_INFO.socialLinks.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="transition-colors hover:text-sky-400"
                  >
                    Instagram
                  </a>
                </div>
              </div>
            </div>

            {/* Contact Form Column */}
            <div className="lg:col-span-7">
              <div className="glass-panel rounded-2xl p-6 sm:p-10">
                {referenceId ? (
                  <div className="space-y-5 py-8 text-center">
                    <CheckCircle2 className="mx-auto h-12 w-12 text-emerald-400" />
                    <div className="space-y-2">
                      <h2 className="text-2xl font-semibold text-white">Message Sent</h2>
                      <p className="mx-auto max-w-md text-sm leading-relaxed text-slate-300">
                        Thank you for contacting Space Robotech Services. Your enquiry has been
                        validated and stored securely.
                      </p>
                      <p className="pt-2 font-[var(--font-mono)] text-xs text-emerald-300">
                        Reference ID: {referenceId}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => setReferenceId('')}
                      className="rounded-lg border border-white/20 px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-white/10 cursor-pointer"
                    >
                      Send Another Enquiry
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-5" noValidate>
                    <h2 className="text-2xl font-semibold text-white">Send an Enquiry</h2>

                    {errorMsg && (
                      <div
                        role="alert"
                        className="rounded-lg border border-rose-500/40 bg-rose-500/10 px-4 py-3 text-sm text-rose-200"
                      >
                        {errorMsg}
                      </div>
                    )}

                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="contact-name"
                          className="mb-1.5 block text-xs font-medium text-slate-300"
                        >
                          Full Name
                        </label>
                        <input
                          id="contact-name"
                          type="text"
                          required
                          value={form.fullName}
                          onChange={(e) => updateField('fullName', e.target.value)}
                          placeholder="Your full name"
                          className="w-full rounded-lg border border-white/15 bg-[#050811] px-3.5 py-2.5 text-sm text-white placeholder-slate-500 focus:border-sky-400 focus:outline-none"
                        />
                        {fieldErrors.fullName && (
                          <p className="mt-1 text-xs text-rose-300">{fieldErrors.fullName}</p>
                        )}
                      </div>

                      <div>
                        <label
                          htmlFor="contact-email"
                          className="mb-1.5 block text-xs font-medium text-slate-300"
                        >
                          Email Address
                        </label>
                        <input
                          id="contact-email"
                          type="email"
                          required
                          value={form.email}
                          onChange={(e) => updateField('email', e.target.value)}
                          placeholder="you@company.com"
                          className="w-full rounded-lg border border-white/15 bg-[#050811] px-3.5 py-2.5 text-sm text-white placeholder-slate-500 focus:border-sky-400 focus:outline-none"
                        />
                        {fieldErrors.email && (
                          <p className="mt-1 text-xs text-rose-300">{fieldErrors.email}</p>
                        )}
                      </div>
                    </div>

                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="contact-phone"
                          className="mb-1.5 block text-xs font-medium text-slate-300"
                        >
                          Phone Number
                        </label>
                        <input
                          id="contact-phone"
                          type="tel"
                          required
                          value={form.phone}
                          onChange={(e) => updateField('phone', e.target.value)}
                          placeholder="+1 555 000 0000"
                          className="w-full rounded-lg border border-white/15 bg-[#050811] px-3.5 py-2.5 text-sm text-white placeholder-slate-500 focus:border-sky-400 focus:outline-none"
                        />
                        {fieldErrors.phone && (
                          <p className="mt-1 text-xs text-rose-300">{fieldErrors.phone}</p>
                        )}
                      </div>

                      <div>
                        <label
                          htmlFor="contact-subject"
                          className="mb-1.5 block text-xs font-medium text-slate-300"
                        >
                          Subject
                        </label>
                        <input
                          id="contact-subject"
                          type="text"
                          required
                          value={form.subject}
                          onChange={(e) => updateField('subject', e.target.value)}
                          placeholder="Research collaboration, project enquiry..."
                          className="w-full rounded-lg border border-white/15 bg-[#050811] px-3.5 py-2.5 text-sm text-white placeholder-slate-500 focus:border-sky-400 focus:outline-none"
                        />
                        {fieldErrors.subject && (
                          <p className="mt-1 text-xs text-rose-300">{fieldErrors.subject}</p>
                        )}
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="contact-message"
                        className="mb-1.5 block text-xs font-medium text-slate-300"
                      >
                        Message
                      </label>
                      <textarea
                        id="contact-message"
                        rows={5}
                        required
                        value={form.message}
                        onChange={(e) => updateField('message', e.target.value)}
                        placeholder="Describe your objectives, timeline, or enquiry details..."
                        className="w-full resize-y rounded-lg border border-white/15 bg-[#050811] px-3.5 py-2.5 text-sm text-white placeholder-slate-500 focus:border-sky-400 focus:outline-none"
                      />
                      {fieldErrors.message && (
                        <p className="mt-1 text-xs text-rose-300">{fieldErrors.message}</p>
                      )}
                    </div>

                    <div className="pt-2">
                      <button
                        type="submit"
                        disabled={submitting}
                        className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-blue-500 disabled:opacity-60 cursor-pointer"
                      >
                        <Send className="h-4 w-4" />
                        {submitting ? 'Sending...' : 'Send Message'}
                      </button>
                    </div>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
