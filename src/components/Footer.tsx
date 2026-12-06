import { Wrench } from 'lucide-react';
import { Link } from '../context/RouterContext';
import { useLanguage } from '../context/LanguageContext';
import { UI_COPY } from '../data/uiCopy';
import { CATEGORY_META } from '../data/toolsData';

export function Footer() {
  const { lang, setLang, t } = useLanguage();
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-white/10 bg-[#05070C] pb-20">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand Column */}
          <div>
            <Link to="/" className="inline-flex items-center gap-2.5">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-blue-600 to-purple-600 text-white">
                <Wrench className="h-4.5 w-4.5" />
              </span>
              <span className="font-display text-lg font-extrabold tracking-tight text-white">
                RozKe<span className="text-blue-400">Tools</span>
              </span>
            </Link>
            <p className="mt-3 text-sm leading-relaxed text-slate-400">
              Free online tools paired with a 10-format Adsterra monetization architecture and centralized <code className="font-mono text-xs text-blue-300">AD_MASTER_CODES</code> management.
            </p>
            <div className="mt-4 flex items-center gap-3 text-xs font-medium text-slate-400">
              <button
                type="button"
                onClick={() => setLang('en')}
                className={`transition-colors ${lang === 'en' ? 'font-bold text-blue-400 underline underline-offset-4' : 'hover:text-white'}`}
              >
                English
              </button>
              <span aria-hidden="true" className="text-slate-600">·</span>
              <button
                type="button"
                onClick={() => setLang('hi')}
                className={`transition-colors ${lang === 'hi' ? 'font-bold text-blue-400 underline underline-offset-4' : 'hover:text-white'}`}
              >
                हिन्दी
              </button>
            </div>
          </div>

          {/* Categories */}
          <div>
            <h3 className="text-sm font-bold text-white">{t(UI_COPY.footer.toolsHeading)}</h3>
            <ul className="mt-3 space-y-2.5 text-sm text-slate-400">
              <li>
                <Link to="/tools" className="transition-colors hover:text-blue-400">
                  {t(UI_COPY.nav.allTools)}
                </Link>
              </li>
              <li>
                <Link to="/category/calculators" className="transition-colors hover:text-blue-400">
                  {t(CATEGORY_META.calculators.label)}
                </Link>
              </li>
              <li>
                <Link to="/category/student" className="transition-colors hover:text-blue-400">
                  {t(CATEGORY_META.student.label)}
                </Link>
              </li>
              <li>
                <Link to="/category/image" className="transition-colors hover:text-blue-400">
                  {t(CATEGORY_META.image.label)}
                </Link>
              </li>
              <li>
                <Link to="/category/text" className="transition-colors hover:text-blue-400">
                  {t(CATEGORY_META.text.label)}
                </Link>
              </li>
              <li>
                <Link to="/category/pdf" className="transition-colors hover:text-blue-400">
                  {t(CATEGORY_META.pdf.label)}
                </Link>
              </li>
            </ul>
          </div>

          {/* Monetization & Resources */}
          <div>
            <h3 className="text-sm font-bold text-white">{t(UI_COPY.footer.companyHeading)}</h3>
            <ul className="mt-3 space-y-2.5 text-sm text-slate-400">
              <li>
                <Link to="/ad-manager" className="font-medium text-purple-400 transition-colors hover:text-purple-300">
                  AD_MASTER_CODES Console
                </Link>
              </li>
              <li>
                <Link to="/blog" className="transition-colors hover:text-blue-400">
                  {t(UI_COPY.sections.tutorialsTitle)}
                </Link>
              </li>
              <li>
                <Link to="/about" className="transition-colors hover:text-blue-400">
                  {t(UI_COPY.footer.about)}
                </Link>
              </li>
              <li>
                <Link to="/contact" className="transition-colors hover:text-blue-400">
                  {t(UI_COPY.footer.contact)}
                </Link>
              </li>
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h3 className="text-sm font-bold text-white">{t(UI_COPY.footer.legalHeading)}</h3>
            <ul className="mt-3 space-y-2.5 text-sm text-slate-400">
              <li>
                <Link to="/privacy-policy" className="transition-colors hover:text-blue-400">
                  {t(UI_COPY.footer.privacy)}
                </Link>
              </li>
              <li>
                <Link to="/terms" className="transition-colors hover:text-blue-400">
                  {t(UI_COPY.footer.terms)}
                </Link>
              </li>
              <li>
                <Link to="/disclaimer" className="transition-colors hover:text-blue-400">
                  {t(UI_COPY.footer.disclaimer)}
                </Link>
              </li>
              <li>
                <Link to="/cookie-policy" className="transition-colors hover:text-blue-400">
                  {t(UI_COPY.footer.cookies)}
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-3 border-t border-white/10 pt-6 text-xs text-slate-500 sm:flex-row sm:items-center">
          <p>© {year} RozKeTools — Free Tools for Everyday Work.</p>
          <p>
            <a href="/sitemap.xml" className="hover:text-slate-300">Sitemap</a>
            <span className="mx-2" aria-hidden="true">·</span>
            <a href="/robots.txt" className="hover:text-slate-300">Robots.txt</a>
          </p>
        </div>
      </div>
    </footer>
  );
}
