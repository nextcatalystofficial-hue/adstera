import { Wrench } from 'lucide-react';
import { Link } from '../context/RouterContext';
import { useLanguage } from '../context/LanguageContext';
import { UI_COPY } from '../data/uiCopy';
import { CATEGORY_META } from '../data/toolsData';

export function Footer() {
  const { lang, setLang, t } = useLanguage();
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-slate-200 bg-slate-50/80">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand Column */}
          <div>
            <Link to="/" className="inline-flex items-center gap-2.5">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-blue-600 to-purple-600 text-white">
                <Wrench className="h-4.5 w-4.5" />
              </span>
              <span className="font-display text-lg font-extrabold tracking-tight text-slate-900">
                RozKe<span className="text-blue-600">Tools</span>
              </span>
            </Link>
            <p className="mt-3 text-sm leading-relaxed text-slate-600">
              {t(UI_COPY.tagline)}{' '}
              {lang === 'hi'
                ? 'छात्रों, क्रिएटर्स और व्यवसायों के लिए तेज़, मुफ़्त और सुरक्षित ऑनलाइन उपकरण।'
                : 'Fast, browser-private utilities for students, bloggers, freelancers, and small businesses.'}
            </p>
            <div className="mt-4 flex items-center gap-3 text-xs font-medium text-slate-600">
              <button
                type="button"
                onClick={() => setLang('en')}
                className={`transition-colors ${lang === 'en' ? 'font-bold text-blue-700 underline underline-offset-4' : 'hover:text-slate-900'}`}
              >
                English
              </button>
              <span aria-hidden="true" className="text-slate-300">·</span>
              <button
                type="button"
                onClick={() => setLang('hi')}
                className={`transition-colors ${lang === 'hi' ? 'font-bold text-blue-700 underline underline-offset-4' : 'hover:text-slate-900'}`}
              >
                हिन्दी
              </button>
            </div>
          </div>

          {/* Categories */}
          <div>
            <h3 className="text-sm font-bold text-slate-900">{t(UI_COPY.footer.toolsHeading)}</h3>
            <ul className="mt-3 space-y-2.5 text-sm text-slate-600">
              <li>
                <Link to="/tools" className="hover:text-blue-700 transition-colors">
                  {t(UI_COPY.nav.allTools)}
                </Link>
              </li>
              <li>
                <Link to="/category/calculators" className="hover:text-blue-700 transition-colors">
                  {t(CATEGORY_META.calculators.label)}
                </Link>
              </li>
              <li>
                <Link to="/category/student" className="hover:text-blue-700 transition-colors">
                  {t(CATEGORY_META.student.label)}
                </Link>
              </li>
              <li>
                <Link to="/category/image" className="hover:text-blue-700 transition-colors">
                  {t(CATEGORY_META.image.label)}
                </Link>
              </li>
              <li>
                <Link to="/category/text" className="hover:text-blue-700 transition-colors">
                  {t(CATEGORY_META.text.label)}
                </Link>
              </li>
              <li>
                <Link to="/category/pdf" className="hover:text-blue-700 transition-colors">
                  {t(CATEGORY_META.pdf.label)}
                </Link>
              </li>
            </ul>
          </div>

          {/* Resources & Publisher */}
          <div>
            <h3 className="text-sm font-bold text-slate-900">{t(UI_COPY.footer.companyHeading)}</h3>
            <ul className="mt-3 space-y-2.5 text-sm text-slate-600">
              <li>
                <Link to="/blog" className="hover:text-blue-700 transition-colors">
                  {t(UI_COPY.sections.tutorialsTitle)}
                </Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-blue-700 transition-colors">
                  {t(UI_COPY.footer.about)}
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-blue-700 transition-colors">
                  {t(UI_COPY.footer.contact)}
                </Link>
              </li>
              <li>
                <Link to="/ad-manager" className="font-medium text-purple-700 hover:text-purple-900 transition-colors">
                  {t(UI_COPY.footer.adManager)}
                </Link>
              </li>
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h3 className="text-sm font-bold text-slate-900">{t(UI_COPY.footer.legalHeading)}</h3>
            <ul className="mt-3 space-y-2.5 text-sm text-slate-600">
              <li>
                <Link to="/privacy-policy" className="hover:text-blue-700 transition-colors">
                  {t(UI_COPY.footer.privacy)}
                </Link>
              </li>
              <li>
                <Link to="/terms" className="hover:text-blue-700 transition-colors">
                  {t(UI_COPY.footer.terms)}
                </Link>
              </li>
              <li>
                <Link to="/disclaimer" className="hover:text-blue-700 transition-colors">
                  {t(UI_COPY.footer.disclaimer)}
                </Link>
              </li>
              <li>
                <Link to="/cookie-policy" className="hover:text-blue-700 transition-colors">
                  {t(UI_COPY.footer.cookies)}
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-3 border-t border-slate-200 pt-6 text-xs text-slate-500 sm:flex-row sm:items-center">
          <p>
            © {year} {t(UI_COPY.footer.copyright)}
          </p>
          <p className="text-slate-400">
            <a href="/sitemap.xml" className="hover:text-slate-700">Sitemap</a>
            <span className="mx-2" aria-hidden="true">·</span>
            <a href="/robots.txt" className="hover:text-slate-700">Robots.txt</a>
          </p>
        </div>
      </div>
    </footer>
  );
}
