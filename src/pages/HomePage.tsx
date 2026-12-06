import { useMemo, useState } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  Gauge,
  Layers,
  Search,
  ShieldCheck,
  Smartphone,
} from 'lucide-react';
import { Link, useRouter } from '../context/RouterContext';
import { useLanguage } from '../context/LanguageContext';
import { TOOLS } from '../data/toolsData';
import { BLOG_POSTS } from '../data/blogData';
import { UI_COPY } from '../data/uiCopy';
import { FormatKey, PlacementId, useAdMaster } from '../context/AdMasterContext';
import { AdSlot, SmartlinkButton } from '../components/AdSlot.jsx';
import { AdManager } from '../components/AdManager.jsx';
import { FormatLibrarySection } from '../components/FormatLibrarySection';
import { PlacementMapSection } from '../components/PlacementMapSection';
import { PerformanceDashboard } from '../components/PerformanceDashboard';
import { SmartlinkOffersSection } from '../components/SmartlinkOffersSection';
import { ToolCard } from '../components/ToolCard';
import { ToolIcon } from '../components/ToolIcon';
import { FaqAccordion } from '../components/FaqAccordion';
import { useSeo } from '../hooks/useSeo';

export function HomePage() {
  const { t } = useLanguage();
  const { navigate } = useRouter();
  const { config } = useAdMaster();
  const [heroSearch, setHeroSearch] = useState('');
  const [managerFocus, setManagerFocus] = useState<{
    tab?: string;
    format?: FormatKey;
    slot?: PlacementId;
  }>({ tab: 'formats' });

  const jsonLd = useMemo(
    () => ({
      '@context': 'https://schema.org',
      '@type': 'WebApplication',
      name: 'RozKeTools Premium Ad Cloud',
      applicationCategory: 'UtilitiesApplication',
      operatingSystem: 'All',
      description:
        'Advanced Adsterra monetization architecture with 16 configurable formats, 39 unique placement IDs, centralized AD_MASTER_CODES, and 12 live browser utilities.',
      offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
    }),
    []
  );

  useSeo({
    title: 'RozKeTools Premium Ad Cloud — Maximize Your Advertising Revenue',
    description:
      'Advanced Adsterra monetization architecture with configurable advertising placements, responsive layouts, centralized AD_MASTER_CODES, and 12 live browser tools.',
    canonicalPath: '/',
    jsonLd,
  });

  const scrollToManager = (opts: { tab?: string; format?: FormatKey; slot?: PlacementId }) => {
    setManagerFocus(opts);
    const el = document.getElementById('ad-manager');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const q = heroSearch.trim().toLowerCase();
  const matchingTools = useMemo(() => {
    if (!q) return [];
    return TOOLS.filter(
      (tool) =>
        tool.name.en.toLowerCase().includes(q) ||
        tool.name.hi.toLowerCase().includes(q) ||
        tool.keywords.some((k) => k.toLowerCase().includes(q))
    ).slice(0, 6);
  }, [q]);

  const activePlacementCount = Object.values(config.placements).filter((p) => p.enabled).length;
  const totalPlacementCount = Object.values(config.placements).length;

  return (
    <div className="bg-[#07090F] text-slate-100">
      {/* Optional Homepage Above-Hero Mobile/Desktop Slot */}
      <div className="mx-auto max-w-7xl px-4 pt-3 sm:px-6 lg:px-8">
        <AdSlot slotId="rzk_home_above_hero" />
      </div>

      {/* HERO SECTION */}
      <section className="relative overflow-hidden border-b border-white/10">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 -top-24 mx-auto h-80 max-w-4xl rounded-full bg-gradient-to-r from-blue-600/20 via-purple-600/20 to-blue-600/15 blur-3xl"
        />

        <div className="relative mx-auto max-w-7xl px-4 pb-14 pt-10 sm:px-6 lg:px-8 lg:pb-16 lg:pt-14">
          <div className="mx-auto max-w-4xl text-center">
            <p className="font-mono text-xs font-medium tracking-wide text-blue-400">
              RozKeTools Premium Ad Cloud · Centralized Adsterra Architecture
            </p>

            <h1
              className="mt-3 font-display font-extrabold tracking-tight text-white"
              style={{ fontSize: 'clamp(2.15rem, 4.3vw, 3.65rem)', lineHeight: 1.1 }}
            >
              Maximize Your Advertising Revenue with Smart Ad Placement
            </h1>

            <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
              Advanced Adsterra monetization architecture with configurable advertising placements, responsive layouts and centralized ad management.
            </p>

            {/* Primary Utility CTAs + Optional Sponsored Smartlink CTAs (only when enabled) */}
            <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
              <Link
                to="/tools"
                className="inline-flex min-h-[46px] items-center justify-center gap-2 whitespace-nowrap rounded-xl bg-gradient-to-r from-blue-600 to-purple-600 px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-blue-950/50 transition-all hover:from-blue-500 hover:to-purple-500"
              >
                <span>Explore All 12 Tools</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
              <a
                href="#formats"
                className="inline-flex min-h-[46px] items-center justify-center gap-2 whitespace-nowrap rounded-xl border border-white/15 bg-white/5 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:border-blue-400/50 hover:bg-white/10"
              >
                <Layers className="h-4 w-4 text-blue-400" />
                View All Formats
              </a>
              <SmartlinkButton target="mainOffer" variant="secondary" />
            </div>

            {/* Clean Unboxed Performance, Mobile-First & Fast-Loading Indicators */}
            <div className="mt-8 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-xs font-medium text-slate-400">
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="h-3.5 w-3.5 text-blue-400" />
                <span className="font-mono text-slate-200 tabular-nums">
                  {activePlacementCount}/{totalPlacementCount}
                </span>{' '}
                Active Placements · 16 Formats
              </span>
              <span aria-hidden="true" className="hidden text-slate-600 sm:inline">·</span>
              <span className="inline-flex items-center gap-1.5 text-slate-300">
                <Smartphone className="h-3.5 w-3.5 text-purple-400" />
                Mobile-First (320px–1440px)
              </span>
              <span aria-hidden="true" className="hidden text-slate-600 sm:inline">·</span>
              <span className="inline-flex items-center gap-1.5 text-slate-300">
                <Gauge className="h-3.5 w-3.5 text-emerald-400" />
                Fast-Loading & Zero Duplicate Scripts
              </span>
            </div>

            {/* Integrated Instant Search for RozKeTools 12 Utilities */}
            <div className="relative mx-auto mt-8 max-w-xl">
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  if (matchingTools.length > 0) {
                    navigate(`/tools/${matchingTools[0].slug}`);
                  } else if (q) {
                    navigate(`/tools?q=${encodeURIComponent(heroSearch.trim())}`);
                  }
                }}
                className="relative flex items-center"
              >
                <Search className="pointer-events-none absolute left-4 h-4.5 w-4.5 text-slate-500" />
                <input
                  type="search"
                  value={heroSearch}
                  onChange={(e) => setHeroSearch(e.target.value)}
                  placeholder="Search RozKeTools utilities (GST, Percentage, Image Compressor, PDF...)"
                  className="h-12 w-full rounded-xl border border-white/15 bg-[#0D111C]/90 pl-11 pr-24 text-sm text-white placeholder:text-slate-500 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 focus:outline-none"
                />
                <button
                  type="submit"
                  className="absolute right-1.5 h-9 rounded-lg bg-blue-600 px-4 text-xs font-semibold text-white hover:bg-blue-500"
                >
                  Search
                </button>
              </form>

              {q && (
                <div className="absolute left-0 right-0 top-14 z-30 overflow-hidden rounded-xl border border-white/15 bg-[#0D111C] text-left shadow-2xl">
                  {matchingTools.length === 0 ? (
                    <p className="px-4 py-4 text-xs text-slate-400">
                      No matching tools found. Try Percentage, Age, GST, Marks, Word, Image, or PDF.
                    </p>
                  ) : (
                    <ul className="divide-y divide-white/5">
                      {matchingTools.map((tool) => (
                        <li key={tool.id}>
                          <Link
                            to={`/tools/${tool.slug}`}
                            className="flex items-center gap-3 px-4 py-2.5 hover:bg-white/5"
                          >
                            <ToolIcon name={tool.iconName} className="h-4 w-4 text-blue-400 shrink-0" />
                            <div className="min-w-0">
                              <p className="truncate text-sm font-semibold text-white">
                                {t(tool.name)}
                              </p>
                              <p className="truncate text-xs text-slate-400">
                                {t(tool.shortDesc)}
                              </p>
                            </div>
                          </Link>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Homepage Below Hero Slot */}
        <div className="py-5">
          <AdSlot slotId="rzk_home_below_hero" />
        </div>

        {/* REVENUE OPTIMIZATION STRATEGY + DESKTOP STICKY SIDEBAR */}
        <section id="strategy" className="scroll-mt-20 py-10">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            <div className="space-y-8 lg:col-span-9">
              <div>
                <p className="font-mono text-xs font-semibold text-blue-400">
                  Sustainable Revenue Optimization Strategy
                </p>
                <h2 className="mt-1 text-2xl font-extrabold text-white sm:text-3xl">
                  High Viewability Without Deceptive Clicks or Layout Shifts
                </h2>
                <p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate-400">
                  Sustainable monetization balances high-visibility ad placements with fast page loading, returning visitors, and genuine content utility. Never run conflicting or overlapping formats simultaneously.
                </p>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="glass-card rounded-2xl p-5">
                  <p className="font-mono text-xs font-semibold text-blue-400">01.</p>
                  <h3 className="mt-1.5 text-base font-bold text-white">
                    Separate Desktop & Mobile Ad Inventories
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-slate-400">
                    Serves 728×90/970×90 leaderboards and 160×600/300×600 sticky rails exclusively on desktop, while serving compact 320×50 and 300×250 slots on 320px–425px mobile screens.
                  </p>
                </div>

                <div className="glass-card rounded-2xl p-5">
                  <p className="font-mono text-xs font-semibold text-purple-400">02.</p>
                  <h3 className="mt-1.5 text-base font-bold text-white">
                    Centralized Single-Paste AD_MASTER_CODES
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-slate-400">
                    Paste official Adsterra codes once in <code className="font-mono text-blue-300">src/config/ads.js</code> to automatically populate every homepage, tool, and blog placement with duplicate-script prevention.
                  </p>
                </div>

                <div className="glass-card rounded-2xl p-5">
                  <p className="font-mono text-xs font-semibold text-blue-400">03.</p>
                  <h3 className="mt-1.5 text-base font-bold text-white">
                    High-Retention Organic Utility Traffic
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-slate-400">
                    12 working student, GST, text, image, and PDF tools drive repeat search visitors and multi-page sessions — lifting total impressions naturally.
                  </p>
                </div>

                <div className="glass-card rounded-2xl p-5">
                  <p className="font-mono text-xs font-semibold text-purple-400">04.</p>
                  <h3 className="mt-1.5 text-base font-bold text-white">
                    Strict Anti-Interruption Safeguards
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-slate-400">
                    Every ad slot reserves exact height (zero CLS), labels advertisements clearly, uses user-initiated Smartlinks & Popunders, and protects mobile touch targets.
                  </p>
                </div>
              </div>

              {/* Homepage Between Hero and Tools Slot */}
              <AdSlot slotId="rzk_home_between_hero_tools" />

              {/* Transparent Smartlink Offer Cards & Recommendation Strip */}
              <SmartlinkOffersSection
                onConfigureSmartlinks={() => scrollToManager({ tab: 'smartlinks' })}
              />
            </div>

            {/* Desktop Sticky Sidebar Rails (Right Sidebar + Sticky Skyscraper + Extra Half-Page) */}
            <aside className="hidden lg:col-span-3 lg:block">
              <div className="sticky top-20 space-y-5">
                <AdSlot slotId="rzk_desk_sticky_sidebar" />
                <AdSlot slotId="rzk_desk_right_sidebar" />
              </div>
            </aside>
          </div>
        </section>

        {/* ALL 16 AD FORMAT LIBRARY CARDS */}
        <div className="border-t border-white/10">
          <FormatLibrarySection
            onEditFormat={(fmtKey) => scrollToManager({ tab: 'formats', format: fmtKey })}
          />
        </div>

        {/* Between Content Sections Slot (Desktop + Mobile Specific) */}
        <div className="space-y-4 py-4">
          <AdSlot slotId="rzk_home_between_content" />
          <AdSlot slotId="rzk_mob_between_content" />
        </div>

        {/* ADVANCED 39-SLOT PLACEMENT MAP */}
        <div className="border-t border-white/10">
          <PlacementMapSection
            onEditPlacement={(slotId) => scrollToManager({ tab: 'placements', slot: slotId })}
          />
        </div>

        {/* CENTRALIZED AD MANAGER (src/components/AdManager.jsx) */}
        <div className="border-t border-white/10">
          <AdManager
            initialTab={managerFocus.tab}
            initialFormat={managerFocus.format}
            initialSlot={managerFocus.slot}
          />
        </div>

        {/* AD PERFORMANCE & COVERAGE DASHBOARD */}
        <div className="border-t border-white/10">
          <PerformanceDashboard />
        </div>

        {/* ALL 12 LIVE BROWSER UTILITIES */}
        <section id="tools-directory" className="scroll-mt-20 border-t border-white/10 py-14">
          <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
            <div>
              <p className="font-mono text-xs font-semibold text-blue-400">
                Live Utility Engine · 12 Browser-Private Tools
              </p>
              <h2 className="mt-1 text-2xl font-extrabold text-white sm:text-3xl">
                Popular Free Tools Driving Organic Traffic
              </h2>
              <p className="mt-2 max-w-2xl text-sm text-slate-400">
                Every tool page works completely client-side and comes pre-mapped to all 9 Individual Tool Page ad slots in <code className="font-mono text-blue-300">AD_MASTER_CODES</code>.
              </p>
            </div>
            <Link
              to="/tools"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-blue-400 hover:text-blue-300 whitespace-nowrap"
            >
              Explore All Tools
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-7 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {TOOLS.map((tool) => (
              <ToolCard key={tool.id} tool={tool} />
            ))}
          </div>

          {/* Below Popular Tools & Between Categories Slots */}
          <div className="mt-8 space-y-4">
            <AdSlot slotId="rzk_home_below_popular_tools" />
            <AdSlot slotId="rzk_home_between_categories" />
          </div>
        </section>

        {/* HELPFUL TUTORIALS */}
        <section className="border-t border-white/10 py-14">
          <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
            <div>
              <p className="font-mono text-xs font-semibold text-purple-400">
                Organic SEO Tutorials · 6 Blog Ad Slots Mapped
              </p>
              <h2 className="mt-1 text-2xl font-extrabold text-white">
                {t(UI_COPY.sections.tutorialsTitle)}
              </h2>
            </div>
            <Link
              to="/blog"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-blue-400 hover:text-blue-300 whitespace-nowrap"
            >
              {t(UI_COPY.sections.viewAll)}
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-3">
            {BLOG_POSTS.map((post) => (
              <Link
                key={post.slug}
                to={`/blog/${post.slug}`}
                className="group glass-card flex flex-col overflow-hidden rounded-2xl transition-all duration-150 hover:-translate-y-0.5 hover:border-blue-500/40"
              >
                <div className="aspect-[4/3] w-full overflow-hidden bg-slate-900">
                  <img
                    src={post.image}
                    alt={t(post.imageAlt)}
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover opacity-90 transition-transform duration-300 group-hover:scale-[1.03] group-hover:opacity-100"
                  />
                </div>
                <div className="flex flex-1 flex-col justify-between p-5">
                  <div>
                    <div className="flex items-center gap-2 text-xs text-slate-400">
                      <span className="font-semibold text-blue-400">{t(post.category)}</span>
                      <span aria-hidden="true">·</span>
                      <span>{post.readTimeMinutes} min read</span>
                    </div>
                    <h3 className="mt-2 text-base font-bold leading-snug text-white group-hover:text-blue-300">
                      {t(post.title)}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-400 line-clamp-2">
                      {t(post.excerpt)}
                    </p>
                  </div>
                  <div className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-blue-400">
                    <span>{t(UI_COPY.sections.readGuide)}</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* Before FAQ Slot */}
        <AdSlot slotId="rzk_home_before_faq" className="my-4" />

        {/* FAQ SECTION */}
        <section className="border-t border-white/10 py-14">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <h2 className="text-2xl font-extrabold text-white">
                {t(UI_COPY.sections.faqTitle)}
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-slate-400">
                Answers regarding free tool privacy, bilingual English/Hindi support, and centralized Adsterra code management.
              </p>
              <div className="mt-4 flex items-center gap-2 text-xs text-emerald-400">
                <ShieldCheck className="h-4 w-4 shrink-0" />
                <span>Zero fabricated publisher IDs or deceptive ad patterns</span>
              </div>
            </div>
            <div className="lg:col-span-8">
              <FaqAccordion items={UI_COPY.homeFaqs} />
            </div>
          </div>
        </section>

        {/* Before Footer Slots (Desktop + Mobile) */}
        <div className="space-y-4 pb-10">
          <AdSlot slotId="rzk_home_before_footer" />
          <AdSlot slotId="rzk_mob_before_footer" />
        </div>
      </div>
    </div>
  );
}
