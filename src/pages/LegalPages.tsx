import React, { useState } from 'react';
import { CheckCircle2, ChevronRight } from 'lucide-react';
import { Link } from '../context/RouterContext';
import { useLanguage } from '../context/LanguageContext';
import { UI_COPY } from '../data/uiCopy';
import { useSeo } from '../hooks/useSeo';

type LegalRoute = 'about' | 'contact' | 'privacy' | 'terms' | 'disclaimer' | 'cookies';

export function LegalPage({ type }: { type: LegalRoute }) {
  const { lang, t } = useLanguage();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('Tool Suggestion');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [formError, setFormError] = useState('');

  const pageMeta: Record<LegalRoute, { title: string; desc: string; path: string }> = {
    about: {
      title: 'About Us | RozKeTools',
      desc: 'Learn about RozKeTools — our mission to deliver fast, free, privacy-respecting online utilities in English and Hindi.',
      path: '/about',
    },
    contact: {
      title: 'Contact Us | RozKeTools',
      desc: 'Reach out to the RozKeTools team with tool suggestions, bug reports, or feedback.',
      path: '/contact',
    },
    privacy: {
      title: 'Privacy Policy | RozKeTools',
      desc: 'Transparent privacy policy explaining local browser file processing, analytics, and third-party Adsterra advertising practices.',
      path: '/privacy-policy',
    },
    terms: {
      title: 'Terms and Conditions | RozKeTools',
      desc: 'Terms of use governing access to free calculators, image utilities, PDF tools, and content on RozKeTools.',
      path: '/terms',
    },
    disclaimer: {
      title: 'Disclaimer | RozKeTools',
      desc: 'Accuracy disclaimer regarding educational, GST tax, financial, and unit calculation tools on RozKeTools.',
      path: '/disclaimer',
    },
    cookies: {
      title: 'Cookie Policy | RozKeTools',
      desc: 'Information on how RozKeTools and third-party advertising partners such as Adsterra use cookies and browser storage.',
      path: '/cookie-policy',
    },
  };

  const meta = pageMeta[type];

  useSeo({
    title: meta.title,
    description: meta.desc,
    canonicalPath: meta.path,
  });

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim()) || message.trim().length < 10) {
      setFormError(
        lang === 'hi'
          ? 'कृपया अपना नाम, मान्य ईमेल और कम से कम 10 अक्षरों का संदेश दर्ज करें।'
          : 'Please enter your name, a valid email address, and a message of at least 10 characters.'
      );
      return;
    }
    setFormError('');
    setSubmitted(true);
  };

  return (
    <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6 lg:px-8">
      <nav aria-label="Breadcrumb" className="mb-5 flex items-center gap-1.5 text-xs text-slate-400">
        <Link to="/" className="hover:text-blue-400">
          {t(UI_COPY.nav.home)}
        </Link>
        <ChevronRight className="h-3.5 w-3.5 text-slate-600" />
        <span className="font-medium text-slate-200">{meta.title.replace(' | RozKeTools', '')}</span>
      </nav>

      <article className="glass-card rounded-2xl p-6 sm:p-10">
        {type === 'about' && (
          <div className="space-y-5 text-sm leading-relaxed text-slate-300 sm:text-base">
            <h1 className="text-3xl font-extrabold text-white">About RozKeTools</h1>
            <p>
              <strong className="text-white">RozKeTools</strong> — <em>Free Tools for Everyday Work</em> — is a lightweight web utility platform and modular Adsterra monetization architecture built to help Indian students, bloggers, freelancers, small business owners, and international visitors complete daily calculations and document tasks quickly without installing heavy apps or paying subscription fees.
            </p>
            <h2 className="pt-2 text-xl font-bold text-white">What Guides Our Platform</h2>
            <ul className="list-disc space-y-2 pl-5">
              <li>
                <strong className="text-white">Browser-First Privacy:</strong> Our Image Compressor, Image Resizer, and PDF Utilities run locally in your browser memory. Your personal photos, signatures, and documents are never uploaded to external servers.
              </li>
              <li>
                <strong className="text-white">Bilingual Accessibility:</strong> Every tool page and tutorial supports both English and Hindi so students and professionals across India can work comfortably in their preferred language.
              </li>
              <li>
                <strong className="text-white">Clean, Sustainable Free Access:</strong> To keep all tools completely free and fast, RozKeTools displays clearly labeled third-party advertisements (such as Adsterra). We never block core tool buttons or use deceptive download prompts.
              </li>
            </ul>
            <p className="rounded-xl border border-white/10 bg-[#080B12] p-4 text-xs text-slate-400">
              Publisher Note: Before launching publicly, replace this overview with your own verified operator details if you operate under a registered business entity. RozKeTools makes no fabricated corporate claims or certifications.
            </p>
          </div>
        )}

        {type === 'contact' && (
          <div className="space-y-6">
            <div>
              <h1 className="text-3xl font-extrabold text-white">Contact Us</h1>
              <p className="mt-2 text-sm leading-relaxed text-slate-400 sm:text-base">
                Have a suggestion for a new calculator, spotted a calculation edge case, or want to share feedback? Send us a message below.
              </p>
            </div>

            {submitted ? (
              <div className="rounded-2xl border border-emerald-500/30 bg-emerald-500/10 p-6">
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 text-emerald-400 shrink-0" />
                  <div>
                    <h2 className="text-base font-bold text-emerald-300">Message Validated &amp; Recorded Locally</h2>
                    <p className="mt-1 text-sm text-emerald-200/90">
                      Thank you, {name}. Your inquiry under &ldquo;{subject}&rdquo; has been received in this interface. Site owners should connect this form to their official support email endpoint (e.g., Formspree, Web3Forms, or a backend mail handler) before going live.
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        setSubmitted(false);
                        setName('');
                        setEmail('');
                        setMessage('');
                      }}
                      className="mt-4 rounded-xl bg-emerald-600 px-4 py-2 text-xs font-semibold text-white hover:bg-emerald-500"
                    >
                      Send Another Message
                    </button>
                  </div>
                </div>
              </div>
            ) : (
              <form onSubmit={handleContactSubmit} className="space-y-4">
                {formError && (
                  <div className="rounded-xl border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-300">
                    {formError}
                  </div>
                )}

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label htmlFor="contact-name" className="mb-1.5 block text-sm font-medium text-slate-300">
                      Your Name
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Full name"
                      className="w-full min-h-[44px] rounded-xl border border-white/10 bg-[#080B12] px-4 py-2 text-sm text-white placeholder:text-slate-600 focus:border-blue-500 focus:outline-none"
                    />
                  </div>
                  <div>
                    <label htmlFor="contact-email" className="mb-1.5 block text-sm font-medium text-slate-300">
                      Email Address
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@example.com"
                      className="w-full min-h-[44px] rounded-xl border border-white/10 bg-[#080B12] px-4 py-2 text-sm text-white placeholder:text-slate-600 focus:border-blue-500 focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="contact-subject" className="mb-1.5 block text-sm font-medium text-slate-300">
                    Topic
                  </label>
                  <select
                    id="contact-subject"
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    className="w-full min-h-[44px] rounded-xl border border-white/10 bg-[#080B12] px-4 py-2 text-sm text-white focus:border-blue-500 focus:outline-none"
                  >
                    <option value="Tool Suggestion">Suggest a New Tool</option>
                    <option value="Bug Report">Report a Bug or Calculation Issue</option>
                    <option value="Advertising & Partnerships">Advertising &amp; General Inquiry</option>
                    <option value="Privacy Request">Privacy / Legal Question</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="contact-message" className="mb-1.5 block text-sm font-medium text-slate-300">
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    rows={5}
                    required
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Share details of your question or suggestion..."
                    className="w-full rounded-xl border border-white/10 bg-[#080B12] p-4 text-sm text-white placeholder:text-slate-600 focus:border-blue-500 focus:outline-none"
                  />
                </div>

                <button
                  type="submit"
                  className="inline-flex min-h-[44px] items-center justify-center rounded-xl bg-gradient-to-r from-blue-600 to-purple-600 px-6 py-2.5 text-sm font-semibold text-white transition-all hover:from-blue-500 hover:to-purple-500"
                >
                  Send Message
                </button>
              </form>
            )}

            <p className="rounded-xl border border-white/10 bg-[#080B12] p-4 text-xs text-slate-400">
              Publisher Setup Reminder: Add your real support email address (for example, contact@yourdomain.com) and connect a verified form handler before submitting your site to ad networks or search engines.
            </p>
          </div>
        )}

        {type === 'privacy' && (
          <div className="space-y-5 text-sm leading-relaxed text-slate-300 sm:text-base">
            <h1 className="text-3xl font-extrabold text-white">Privacy Policy</h1>
            <p className="text-xs text-slate-400">Last Updated: 2026</p>
            <p>
              RozKeTools respects your privacy. This policy explains transparently how data is handled when you use our calculators, text tools, image tools, and PDF utilities.
            </p>
            <h2 className="pt-2 text-xl font-bold text-white">1. Local Browser File Processing</h2>
            <p>
              All image compression, image resizing, text counting, and PDF utilities (merge, split, image-to-PDF, metadata cleaning) execute entirely on your device inside your web browser. RozKeTools does not upload, view, copy, or store your uploaded files on any server.
            </p>
            <h2 className="pt-2 text-xl font-bold text-white">2. Preferences Stored in Your Browser</h2>
            <p>
              We use browser <code className="font-mono text-blue-300">localStorage</code> solely to remember your selected language (English or Hindi) and, if you visit the publisher configuration tool, your ad placement settings.
            </p>
            <h2 className="pt-2 text-xl font-bold text-white">3. Third-Party Advertising (Adsterra) &amp; Analytics</h2>
            <p>
              To provide free online tools, RozKeTools may display third-party advertisements through networks such as Adsterra, and may measure aggregate traffic via Google Analytics when configured by the site owner. These third-party services may use cookies, IP addresses, or device identifiers in accordance with their respective privacy policies to deliver relevant ads, enforce frequency caps, and prevent ad fraud.
            </p>
            <h2 className="pt-2 text-xl font-bold text-white">4. Your Choices</h2>
            <p>
              You can clear or block third-party cookies in your browser settings at any time. Disabling cookies will not prevent our calculators or browser tools from functioning.
            </p>
          </div>
        )}

        {type === 'terms' && (
          <div className="space-y-5 text-sm leading-relaxed text-slate-300 sm:text-base">
            <h1 className="text-3xl font-extrabold text-white">Terms and Conditions</h1>
            <p className="text-xs text-slate-400">Last Updated: 2026</p>
            <p>
              By accessing or using RozKeTools, you agree to the following terms of use. If you do not agree, please discontinue use of the website.
            </p>
            <h2 className="pt-2 text-xl font-bold text-white">1. Permitted Use</h2>
            <p>
              RozKeTools grants you free personal, educational, and commercial access to our online calculators, text utilities, image optimizers, and PDF utilities. You agree not to abuse, scrape aggressively, attempt to disrupt site availability, or manipulate advertising impressions.
            </p>
            <h2 className="pt-2 text-xl font-bold text-white">2. Service Provided &ldquo;As Is&rdquo;</h2>
            <p>
              All tools and guides are provided on an &ldquo;as is&rdquo; and &ldquo;as available&rdquo; basis without warranties of any kind. Always keep backup copies of important images and PDF files before processing.
            </p>
            <h2 className="pt-2 text-xl font-bold text-white">3. Third-Party Links &amp; Ads</h2>
            <p>
              Advertisements displayed on RozKeTools are served by third-party networks. We do not endorse external advertiser websites or control their content or offers.
            </p>
          </div>
        )}

        {type === 'disclaimer' && (
          <div className="space-y-5 text-sm leading-relaxed text-slate-300 sm:text-base">
            <h1 className="text-3xl font-extrabold text-white">Disclaimer</h1>
            <p>
              The calculators, converters, and tutorial articles on RozKeTools are created for general informational, educational, and everyday productivity purposes.
            </p>
            <h2 className="pt-2 text-xl font-bold text-white">Financial, GST &amp; Academic Accuracy</h2>
            <p>
              While we verify mathematical formulas carefully, tax rates (including Indian GST slabs), university CGPA conversion factors, and competitive exam age eligibility rules can change by authority or jurisdiction. RozKeTools does not provide certified legal, tax, accounting, or academic advisory services. Always confirm official figures with your accountant, university registrar, or official exam notification.
            </p>
            <h2 className="pt-2 text-xl font-bold text-white">Advertising Transparency</h2>
            <p>
              Third-party advertisements are clearly labeled as &ldquo;Advertisement&rdquo; to separate sponsored units from RozKeTools utilities.
            </p>
          </div>
        )}

        {type === 'cookies' && (
          <div className="space-y-5 text-sm leading-relaxed text-slate-300 sm:text-base">
            <h1 className="text-3xl font-extrabold text-white">Cookie Policy</h1>
            <p>
              This Cookie Policy explains how RozKeTools and third-party partners use cookies and local browser storage.
            </p>
            <h2 className="pt-2 text-xl font-bold text-white">1. Essential &amp; Preference Storage</h2>
            <p>
              RozKeTools uses browser localStorage to save your language choice (English or Hindi) and sessionStorage to enforce respectful advertising frequency limits (such as limiting global ad scripts per session).
            </p>
            <h2 className="pt-2 text-xl font-bold text-white">2. Analytics &amp; Advertising Cookies</h2>
            <p>
              When enabled by the site publisher, Google Analytics and advertising partners such as Adsterra may set cookies to measure aggregate pageviews, detect invalid traffic, cap ad repetition, and serve relevant ads.
            </p>
            <h2 className="pt-2 text-xl font-bold text-white">3. Managing Cookies</h2>
            <p>
              You can control, restrict, or delete cookies through your browser settings (Chrome, Safari, Firefox, Edge). All RozKeTools calculators and file utilities continue to work even if third-party cookies are disabled.
            </p>
          </div>
        )}
      </article>
    </div>
  );
}
