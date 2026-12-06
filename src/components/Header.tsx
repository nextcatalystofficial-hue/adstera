import { useEffect, useRef, useState } from 'react';
import { Globe, Menu, Search, Wrench, X } from 'lucide-react';
import { Link, useRouter } from '../context/RouterContext';
import { useLanguage } from '../context/LanguageContext';
import { UI_COPY } from '../data/uiCopy';
import { TOOLS } from '../data/toolsData';
import { ToolIcon } from './ToolIcon';

export function Header() {
  const { pathname, navigate } = useRouter();
  const { lang, setLang, t } = useLanguage();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState('');
  const searchInputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    setMobileOpen(false);
    setSearchOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (searchOpen) {
      setTimeout(() => searchInputRef.current?.focus(), 40);
    }
  }, [searchOpen]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchOpen((v) => !v);
      } else if (e.key === 'Escape') {
        setSearchOpen(false);
        setMobileOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const navLinks = [
    { to: '/', label: t(UI_COPY.nav.home) },
    { to: '/tools', label: t(UI_COPY.nav.allTools) },
    { to: '/category/calculators', label: t(UI_COPY.nav.calculators) },
    { to: '/category/image', label: t(UI_COPY.nav.imageTools) },
    { to: '/category/pdf', label: t(UI_COPY.nav.pdfTools) },
    { to: '/category/text', label: t(UI_COPY.nav.textTools) },
    { to: '/blog', label: t(UI_COPY.nav.blog) },
  ];

  const trimmedQ = query.trim().toLowerCase();
  const searchMatches = trimmedQ
    ? TOOLS.filter(
        (tool) =>
          tool.name.en.toLowerCase().includes(trimmedQ) ||
          tool.name.hi.toLowerCase().includes(trimmedQ) ||
          tool.shortDesc.en.toLowerCase().includes(trimmedQ) ||
          tool.keywords.some((k) => k.toLowerCase().includes(trimmedQ))
      )
    : TOOLS.slice(0, 6);

  return (
    <>
      <header className="sticky top-0 z-40 border-b border-slate-200/90 bg-white/95 backdrop-blur-sm">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
          {/* Zone 1: Brand Wordmark */}
          <Link
            to="/"
            className="flex items-center gap-2.5 whitespace-nowrap shrink-0 focus-visible:outline-2"
          >
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-blue-600 to-purple-600 text-white shadow-xs">
              <Wrench className="h-4.5 w-4.5" />
            </span>
            <span className="font-display text-lg font-extrabold tracking-tight text-slate-900">
              RozKe<span className="text-blue-600">Tools</span>
            </span>
          </Link>

          {/* Zone 2: Primary Desktop Navigation */}
          <nav
            aria-label="Primary"
            className="hidden items-center gap-5 xl:gap-6 lg:flex"
          >
            {navLinks.map((item) => {
              const active =
                item.to === '/' ? pathname === '/' : pathname.startsWith(item.to);
              return (
                <Link
                  key={item.to}
                  to={item.to}
                  className={`whitespace-nowrap shrink-0 text-sm font-medium transition-colors ${
                    active
                      ? 'text-blue-700 underline decoration-blue-600 decoration-2 underline-offset-8'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          {/* Zone 3: Search + Language Selector + Mobile Menu */}
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              aria-label={t(UI_COPY.nav.search)}
              className="inline-flex h-10 items-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-3 text-sm font-medium text-slate-600 transition-colors hover:border-blue-300 hover:bg-white hover:text-slate-900 whitespace-nowrap"
            >
              <Search className="h-4 w-4 text-slate-500" />
              <span className="hidden sm:inline">{t(UI_COPY.nav.search)}</span>
            </button>

            <button
              type="button"
              onClick={() => setLang(lang === 'en' ? 'hi' : 'en')}
              aria-label="Switch language between English and Hindi"
              className="inline-flex h-10 items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 text-xs font-semibold text-slate-700 transition-colors hover:border-blue-300 hover:text-blue-700 whitespace-nowrap"
            >
              <Globe className="h-3.5 w-3.5 text-blue-600" />
              <span>{lang === 'en' ? 'हिंदी' : 'EN'}</span>
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen((v) => !v)}
              aria-label="Toggle menu"
              aria-expanded={mobileOpen}
              className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 text-slate-700 hover:bg-slate-50 lg:hidden"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileOpen && (
          <div className="border-t border-slate-200 bg-white px-4 py-4 shadow-lg lg:hidden">
            <nav className="flex flex-col gap-1">
              {navLinks.map((item) => {
                const active =
                  item.to === '/' ? pathname === '/' : pathname.startsWith(item.to);
                return (
                  <Link
                    key={item.to}
                    to={item.to}
                    className={`rounded-xl px-3.5 py-2.5 text-sm font-medium ${
                      active
                        ? 'bg-blue-50 text-blue-700'
                        : 'text-slate-700 hover:bg-slate-50'
                    }`}
                  >
                    {item.label}
                  </Link>
                );
              })}
            </nav>
          </div>
        )}
      </header>

      {/* Instant Search Modal */}
      {searchOpen && (
        <div
          className="fixed inset-0 z-50 flex items-start justify-center bg-slate-900/40 px-4 pt-20 backdrop-blur-[2px]"
          onClick={() => setSearchOpen(false)}
        >
          <div
            className="w-full max-w-xl overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center gap-3 border-b border-slate-200 px-4 py-3">
              <Search className="h-5 w-5 text-blue-600 shrink-0" />
              <input
                ref={searchInputRef}
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' && searchMatches.length > 0) {
                    navigate(`/tools/${searchMatches[0].slug}`);
                    setSearchOpen(false);
                    setQuery('');
                  }
                }}
                placeholder={t(UI_COPY.hero.searchPlaceholder)}
                className="w-full bg-transparent text-base text-slate-900 placeholder:text-slate-400 focus:outline-none"
              />
              <button
                type="button"
                onClick={() => setSearchOpen(false)}
                aria-label="Close search"
                className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-700"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="max-h-80 overflow-y-auto p-2">
              {searchMatches.length === 0 ? (
                <p className="px-4 py-8 text-center text-sm text-slate-500">
                  {t(UI_COPY.common.noToolsFound)}
                </p>
              ) : (
                <ul className="divide-y divide-slate-100">
                  {searchMatches.map((tool) => (
                    <li key={tool.id}>
                      <button
                        type="button"
                        onClick={() => {
                          navigate(`/tools/${tool.slug}`);
                          setSearchOpen(false);
                          setQuery('');
                        }}
                        className="flex w-full items-center gap-3.5 rounded-xl px-3.5 py-3 text-left transition-colors hover:bg-blue-50/70"
                      >
                        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-blue-50 text-blue-600">
                          <ToolIcon name={tool.iconName} className="h-4.5 w-4.5" />
                        </span>
                        <div className="min-w-0">
                          <p className="truncate text-sm font-semibold text-slate-900">
                            {t(tool.name)}
                          </p>
                          <p className="truncate text-xs text-slate-500">
                            {t(tool.shortDesc)}
                          </p>
                        </div>
                      </button>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
