import { useEffect, useState } from 'react';
import { Menu, Rocket, Wrench, X } from 'lucide-react';
import { Link, useRouter } from '../context/RouterContext';

export function Header() {
  const { pathname, navigate } = useRouter();
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  const handleSectionLink = (sectionId: string) => {
    setMobileOpen(false);
    if (pathname === '/') {
      const target = document.getElementById(sectionId);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' });
        return;
      }
    }
    navigate(`/#${sectionId}`);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-[#07090F]/92 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-6 px-4 sm:px-6 lg:px-8">
        {/* Zone 1: RozKeTools Wordmark */}
        <Link
          to="/"
          className="flex items-center gap-2.5 whitespace-nowrap shrink-0 focus-visible:outline-2"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-blue-600 to-purple-600 text-white shadow-sm shadow-blue-950/60">
            <Wrench className="h-4.5 w-4.5" />
          </span>
          <span className="font-display text-lg font-extrabold tracking-tight text-white">
            RozKe<span className="text-blue-400">Tools</span>
          </span>
        </Link>

        {/* Zone 2: Exact Requested Single-Line Nav Links */}
        <nav aria-label="Primary" className="hidden items-center gap-6 lg:flex">
          <button
            type="button"
            onClick={() => handleSectionLink('strategy')}
            className="whitespace-nowrap shrink-0 text-sm font-medium text-slate-300 transition-colors hover:text-white"
          >
            Strategy
          </button>
          <button
            type="button"
            onClick={() => handleSectionLink('formats')}
            className="whitespace-nowrap shrink-0 text-sm font-medium text-slate-300 transition-colors hover:text-white"
          >
            Formats
          </button>
          <button
            type="button"
            onClick={() => handleSectionLink('placement-map')}
            className="whitespace-nowrap shrink-0 text-sm font-medium text-slate-300 transition-colors hover:text-white"
          >
            Placement Map
          </button>
          <button
            type="button"
            onClick={() => handleSectionLink('ad-manager')}
            className="whitespace-nowrap shrink-0 text-sm font-medium text-slate-300 transition-colors hover:text-white"
          >
            Ad Manager
          </button>
          <button
            type="button"
            onClick={() => handleSectionLink('performance')}
            className="whitespace-nowrap shrink-0 text-sm font-medium text-slate-300 transition-colors hover:text-white"
          >
            Performance
          </button>
        </nav>

        {/* Zone 3: Primary CTA ("Deploy Faster") + Mobile Menu Toggle */}
        <div className="flex items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={() => handleSectionLink('ad-manager')}
            className="inline-flex h-10 items-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-purple-600 px-4 text-xs font-semibold text-white shadow-sm shadow-blue-950/50 transition-all hover:from-blue-500 hover:to-purple-500 whitespace-nowrap shrink-0 sm:text-sm"
          >
            <Rocket className="h-3.5 w-3.5 shrink-0" />
            <span>Deploy Faster</span>
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label="Toggle navigation menu"
            aria-expanded={mobileOpen}
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-slate-200 hover:bg-white/10 lg:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Drawer */}
      {mobileOpen && (
        <div className="border-t border-white/10 bg-[#0B0F1A] px-4 py-4 shadow-2xl lg:hidden">
          <nav className="flex flex-col gap-1">
            {[
              { id: 'strategy', label: 'Strategy' },
              { id: 'formats', label: 'Formats (16)' },
              { id: 'placement-map', label: 'Placement Map' },
              { id: 'ad-manager', label: 'Ad Manager' },
              { id: 'performance', label: 'Performance' },
            ].map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => handleSectionLink(item.id)}
                className="rounded-xl px-3.5 py-2.5 text-left text-sm font-medium text-slate-200 hover:bg-white/5"
              >
                {item.label}
              </button>
            ))}
            <div className="my-1.5 border-t border-white/10" />
            <Link
              to="/tools"
              className="rounded-xl px-3.5 py-2.5 text-sm font-medium text-blue-400 hover:bg-white/5"
            >
              All 12 Working Free Tools
            </Link>
            <Link
              to="/blog"
              className="rounded-xl px-3.5 py-2.5 text-sm font-medium text-slate-300 hover:bg-white/5"
            >
              Tutorials & Guides
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
