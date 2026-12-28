import { COMPANY_INFO } from '../data/siteContent.ts';

interface LegalPageProps {
  type: 'privacy' | 'terms';
}

export function LegalPage({ type }: LegalPageProps) {
  const isPrivacy = type === 'privacy';

  return (
    <div className="pt-16">
      <section className="atmospheric-glow border-b border-white/10 bg-[#050811] py-20">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 space-y-3">
          <p className="font-[var(--font-mono)] text-xs tracking-[0.16em] text-sky-400">
            LEGAL
          </p>
          <h1 className="text-4xl font-semibold tracking-tight text-white">
            {isPrivacy ? 'Privacy Policy' : 'Terms and Conditions'}
          </h1>
          <p className="text-sm text-slate-400">
            Template legal notice for {COMPANY_INFO.name} — review and tailor with legal counsel
            prior to public launch.
          </p>
        </div>
      </section>

      <section className="bg-[#070b16] py-16">
        <div className="mx-auto max-w-4xl space-y-8 px-4 text-sm leading-relaxed text-slate-300 sm:px-6 lg:px-8">
          {isPrivacy ? (
            <>
              <div className="space-y-2 border-t border-white/10 pt-6 first:border-t-0 first:pt-0">
                <h2 className="text-xl font-semibold text-white">1. Information We Collect</h2>
                <p>
                  When you submit a contact enquiry or career profile through this website, we
                  collect the details you voluntarily provide, including your full name, email
                  address, phone number, message content, optional portfolio links, and uploaded
                  resume documents (PDF, DOC, or DOCX).
                </p>
              </div>
              <div className="space-y-2 border-t border-white/10 pt-6">
                <h2 className="text-xl font-semibold text-white">2. How Information Is Used</h2>
                <p>
                  Submitted information is used solely to respond to business enquiries, evaluate
                  potential future talent profiles, maintain security logs, and prevent automated
                  abuse. We do not sell personal information to third parties.
                </p>
              </div>
              <div className="space-y-2 border-t border-white/10 pt-6">
                <h2 className="text-xl font-semibold text-white">3. Data Storage &amp; Security</h2>
                <p>
                  Inputs are validated on the server and uploaded files are restricted by format and
                  size, renamed with non-guessable identifiers, and stored outside public web
                  directories.
                </p>
              </div>
              <div className="space-y-2 border-t border-white/10 pt-6">
                <h2 className="text-xl font-semibold text-white">4. Your Rights &amp; Contact</h2>
                <p>
                  To request correction or deletion of previously submitted details, contact us at{' '}
                  <span className="text-sky-400">{COMPANY_INFO.contactEmail}</span>.
                </p>
              </div>
            </>
          ) : (
            <>
              <div className="space-y-2 border-t border-white/10 pt-6 first:border-t-0 first:pt-0">
                <h2 className="text-xl font-semibold text-white">1. Informational Purpose</h2>
                <p>
                  Content on this website describes the positioning, capabilities, research
                  directions, and conceptual project proposals of {COMPANY_INFO.name}. Conceptual
                  projects and illustrative career profiles do not constitute binding offers,
                  guarantees, or active vacancies unless explicitly confirmed in writing.
                </p>
              </div>
              <div className="space-y-2 border-t border-white/10 pt-6">
                <h2 className="text-xl font-semibold text-white">2. Intellectual Property</h2>
                <p>
                  Branding, visual elements, architectural concepts, and written copy belong to{' '}
                  {COMPANY_INFO.name} unless otherwise noted. Unauthorized reproduction or
                  commercial redistribution is prohibited.
                </p>
              </div>
              <div className="space-y-2 border-t border-white/10 pt-6">
                <h2 className="text-xl font-semibold text-white">3. Acceptable Use</h2>
                <p>
                  Users agree not to misuse contact or career submission endpoints, attempt
                  unauthorized access, upload executable payloads, or disrupt platform availability.
                </p>
              </div>
              <div className="space-y-2 border-t border-white/10 pt-6">
                <h2 className="text-xl font-semibold text-white">4. Limitation of Liability</h2>
                <p>
                  This website is provided on an as-is basis for informational review. Final
                  technical, commercial, and employment terms are governed exclusively by signed
                  written agreements.
                </p>
              </div>
            </>
          )}
        </div>
      </section>
    </div>
  );
}
