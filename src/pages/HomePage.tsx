import { useMemo, useState } from 'react';
import { ArrowRight, CheckCircle2, Search, ShieldCheck, Zap } from 'lucide-react';
import { Link, useRouter } from '../context/RouterContext';
import { useLanguage } from '../context/LanguageContext';
import { UI_COPY } from '../data/uiCopy';
import { CATEGORY_META, getToolsByCategory, TOOLS } from '../data/toolsData';
import { BLOG_POSTS } from '../data/blogData';
import { ToolCard } from '../components/ToolCard';
import { ToolIcon } from '../components/ToolIcon';
import { FaqAccordion } from '../components/FaqAccordion';
import { AdSlot } from '../components/AdSlot';
import { useSeo } from '../hooks/useSeo';

export function HomePage() {
  const { lang, t } = useLanguage();
  const { navigate } = useRouter();
  const [heroQuery, setHeroQuery] = useState('');
  const [spotlightTab, setSpotlightTab] = useState<'trending' | 'recent'>('trending');

  const homeJsonLd = useMemo(
    () => ({
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: UI_COPY.homeFaqs.map((faq) => ({
        '@type': 'Question',
        name: faq.question[lang],
        acceptedAnswer: {
          '@type': 'Answer',
          text: faq.answer[lang],
        },
      })),
    }),
    [lang]
  );

  useSeo({
    title:
      lang === 'hi'
        ? 'RozKeTools — दैनिक कार्यों के लिए मुफ़्त ऑनलाइन टूल्स'
        : 'RozKeTools — Free Online Tools for Everyday Work',
    description:
      lang === 'hi'
        ? 'प्रतिशत, जीएसटी, आयु, अंक, उपस्थिति कैलकुलेटर, वर्ड काउंटर, इमेज कंप्रेसर और पीडीएफ टूल्स — तेज़ और 100% मुफ़्त।'
        : 'Free, fast online calculators, image compressor, image resizer, PDF utilities, word counter, and unit converter in English and Hindi.',
    canonicalPath: '/',
    jsonLd: homeJsonLd,
  });

  const q = heroQuery.trim().toLowerCase();
  const liveMatches = useMemo(() => {
    if (!q) return [];
    return TOOLS.filter(
      (tool) =>
        tool.name.en.toLowerCase().includes(q) ||
        tool.name.hi.toLowerCase().includes(q) ||
        tool.shortDesc.en.toLowerCase().includes(q) ||
        tool.keywords.some((k) => k.toLowerCase().includes(q))
    ).slice(0, 6);
  }, [q]);

  const trendingTools = TOOLS.filter((item) => item.trending);
  const recentTools = TOOLS.filter((item) => item.recentlyAdded);

  const studentTools = getToolsByCategory('student').slice(0, 4);
  const imageTools = getToolsByCategory('image');
  const textTools = getToolsByCategory('text');
  const calculatorTools = getToolsByCategory('calculators').slice(0, 4);

  const handleHeroSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (liveMatches.length > 0) {
      navigate(`/tools/${liveMatches[0].slug}`);
    } else if (q) {
      navigate(`/tools?q=${encodeURIComponent(heroQuery.trim())}`);
    } else {
      navigate('/tools');
    }
  };

  return (
    <div className="bg-white">
      {/* HERO SECTION */}
      <section className="relative overflow-hidden border-b border-slate-100 bg-gradient-to-b from-blue-50/70 via-white to-white">
        <div className="mx-auto max-w-5xl px-4 pb-14 pt-12 text-center sm:px-6 sm:pt-16 lg:px-8 lg:pb-16 lg:pt-20">
          <p className="text-xs font-semibold tracking-wide text-blue-700">
            RozKeTools · {t(UI_COPY.tagline)}
          </p>

          <h1
            className="mx-auto mt-3 max-w-3xl font-display font-extrabold tracking-tight text-slate-900"
            style={{ fontSize: 'clamp(2.15rem, 4.2vw, 3.5rem)', lineHeight: 1.12 }}
          >
            {t(UI_COPY.hero.headline)}
          </h1>

          <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-slate-600 sm:text-lg">
            {t(UI_COPY.hero.subtitle)}
          </p>

          {/* Large Hero Search Bar */}
          <div className="relative mx-auto mt-8 max-w-2xl">
            <form onSubmit={handleHeroSearchSubmit} className="relative flex items-center">
              <Search className="pointer-events-none absolute left-4 h-5 w-5 text-slate-400" />
              <input
                type="search"
                value={heroQuery}
                onChange={(e) => setHeroQuery(e.target.value)}
                placeholder={t(UI_COPY.hero.searchPlaceholder)}
                aria-label={t(UI_COPY.hero.searchPlaceholder)}
                className="h-14 w-full rounded-2xl border border-slate-300 bg-white pl-12 pr-28 text-base text-slate-900 shadow-sm transition-shadow placeholder:text-slate-400 focus:border-blue-600 focus:ring-4 focus:ring-blue-100 focus:outline-none"
              />
              <button
                type="submit"
                className="absolute right-2 inline-flex h-10 items-center justify-center rounded-xl bg-blue-600 px-5 text-sm font-semibold text-white transition-colors hover:bg-blue-700"
              >
                {t(UI_COPY.nav.search)}
              </button>
            </form>

            {/* Live Instant Dropdown */}
            {q.length > 0 && (
              <div className="absolute left-0 right-0 top-16 z-30 overflow-hidden rounded-2xl border border-slate-200 bg-white text-left shadow-xl">
                {liveMatches.length === 0 ? (
                  <p className="px-4 py-5 text-sm text-slate-500">
                    {t(UI_COPY.common.noToolsFound)}
                  </p>
                ) : (
                  <ul className="divide-y divide-slate-100">
                    {liveMatches.map((tool) => (
                      <li key={tool.id}>
                        <Link
                          to={`/tools/${tool.slug}`}
                          className="flex items-center gap-3 px-4 py-3 transition-colors hover:bg-blue-50/70"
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
                        </Link>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            )}
          </div>

          {/* Primary & Secondary CTAs */}
          <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
            <Link
              to="/tools"
              className="inline-flex min-h-[46px] items-center gap-2 rounded-xl bg-blue-600 px-6 py-2.5 text-sm font-semibold text-white shadow-xs transition-colors hover:bg-blue-700 whitespace-nowrap"
            >
              {t(UI_COPY.hero.exploreAll)}
              <ArrowRight className="h-4 w-4" />
            </Link>
            <a
              href="#popular-tools"
              className="inline-flex min-h-[46px] items-center gap-2 rounded-xl border border-slate-300 bg-white px-6 py-2.5 text-sm font-semibold text-slate-800 transition-colors hover:border-purple-300 hover:bg-purple-50/50 hover:text-purple-800 whitespace-nowrap"
            >
              {t(UI_COPY.hero.popularTools)}
            </a>
          </div>

          {/* Clean Unboxed Trust Indicators */}
          <div className="mt-7 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-xs font-medium text-slate-500 sm:text-sm">
            <span className="inline-flex items-center gap-1.5">
              <CheckCircle2 className="h-4 w-4 text-blue-600" />
              {t(UI_COPY.hero.trustFree)}
            </span>
            <span aria-hidden="true" className="hidden text-slate-300 sm:inline">·</span>
            <span className="inline-flex items-center gap-1.5">
              <Zap className="h-4 w-4 text-purple-600" />
              {t(UI_COPY.hero.trustFast)}
            </span>
            <span aria-hidden="true" className="hidden text-slate-300 sm:inline">·</span>
            <span className="inline-flex items-center gap-1.5">
              <ShieldCheck className="h-4 w-4 text-emerald-600" />
              {t(UI_COPY.hero.trustEasy)}
            </span>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Ad Slot 2: Below Homepage Hero */}
        <AdSlot slotId="rzk_below_hero" />

        {/* POPULAR TOOLS (12 CARDS) */}
        <section id="popular-tools" className="py-10 sm:py-12">
          <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
            <div>
              <h2 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
                {t(UI_COPY.sections.popularTitle)}
              </h2>
              <p className="mt-1.5 max-w-2xl text-sm text-slate-600 sm:text-base">
                {t(UI_COPY.sections.popularSubtitle)}
              </p>
            </div>
            <Link
              to="/tools"
              className="inline-flex items-center gap-1 text-sm font-semibold text-blue-700 hover:text-blue-800 whitespace-nowrap"
            >
              {t(UI_COPY.sections.viewAll)}
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-7 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {TOOLS.map((tool) => (
              <ToolCard key={tool.id} tool={tool} />
            ))}
          </div>
        </section>

        {/* Ad Slot 3: Between Popular Tool Sections */}
        <AdSlot slotId="rzk_between_tools" />

        {/* TRENDING & RECENTLY ADDED TOOLS */}
        <section className="border-t border-slate-100 py-10 sm:py-12">
          <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
            <div>
              <h2 className="text-2xl font-bold tracking-tight text-slate-900">
                {spotlightTab === 'trending'
                  ? t(UI_COPY.sections.trendingTab)
                  : t(UI_COPY.sections.recentTab)}
              </h2>
              <p className="mt-1 text-sm text-slate-600">
                {lang === 'hi'
                  ? 'छात्रों और क्रिएटर्स द्वारा सबसे अधिक खोजे जा रहे और नए जोड़े गए उपकरण।'
                  : 'High-demand tools searched by students, bloggers, and businesses right now.'}
              </p>
            </div>

            <div className="inline-flex rounded-xl bg-slate-100 p-1">
              <button
                type="button"
                onClick={() => setSpotlightTab('trending')}
                className={`min-h-[38px] rounded-lg px-4 py-1.5 text-xs font-semibold transition-colors sm:text-sm whitespace-nowrap ${
                  spotlightTab === 'trending'
                    ? 'bg-white text-blue-700 shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {t(UI_COPY.sections.trendingTab)}
              </button>
              <button
                type="button"
                onClick={() => setSpotlightTab('recent')}
                className={`min-h-[38px] rounded-lg px-4 py-1.5 text-xs font-semibold transition-colors sm:text-sm whitespace-nowrap ${
                  spotlightTab === 'recent'
                    ? 'bg-white text-purple-700 shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {t(UI_COPY.sections.recentTab)}
              </button>
            </div>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {(spotlightTab === 'trending' ? trendingTools : recentTools).slice(0, 4).map((tool) => (
              <ToolCard key={tool.id} tool={tool} />
            ))}
          </div>
        </section>

        {/* CATEGORY SHOWCASES: STUDENT, IMAGE, TEXT, USEFUL CALCULATORS */}
        <section className="border-t border-slate-100 py-10 sm:py-12">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
            {/* Student Tools */}
            <div className="rounded-2xl border border-slate-200 bg-slate-50/50 p-6">
              <div className="flex items-center justify-between gap-2">
                <h2 className="text-xl font-bold text-slate-900">
                  {t(UI_COPY.sections.studentTools)}
                </h2>
                <Link
                  to="/category/student"
                  className="text-xs font-semibold text-blue-700 hover:underline whitespace-nowrap"
                >
                  {t(UI_COPY.sections.viewAll)}
                </Link>
              </div>
              <p className="mt-1 text-sm text-slate-600">
                {t(CATEGORY_META.student.description)}
              </p>
              <ul className="mt-4 divide-y divide-slate-200/80">
                {studentTools.map((tool) => (
                  <li key={tool.id}>
                    <Link
                      to={`/tools/${tool.slug}`}
                      className="flex items-center justify-between gap-3 py-3 text-sm transition-colors hover:text-blue-700"
                    >
                      <span className="flex items-center gap-3 font-semibold text-slate-800">
                        <ToolIcon name={tool.iconName} className="h-4 w-4 text-blue-600 shrink-0" />
                        {t(tool.name)}
                      </span>
                      <ArrowRight className="h-4 w-4 text-slate-400 shrink-0" />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Useful Online Calculators */}
            <div className="rounded-2xl border border-slate-200 bg-slate-50/50 p-6">
              <div className="flex items-center justify-between gap-2">
                <h2 className="text-xl font-bold text-slate-900">
                  {t(UI_COPY.sections.usefulCalculators)}
                </h2>
                <Link
                  to="/category/calculators"
                  className="text-xs font-semibold text-blue-700 hover:underline whitespace-nowrap"
                >
                  {t(UI_COPY.sections.viewAll)}
                </Link>
              </div>
              <p className="mt-1 text-sm text-slate-600">
                {t(CATEGORY_META.calculators.description)}
              </p>
              <ul className="mt-4 divide-y divide-slate-200/80">
                {calculatorTools.map((tool) => (
                  <li key={tool.id}>
                    <Link
                      to={`/tools/${tool.slug}`}
                      className="flex items-center justify-between gap-3 py-3 text-sm transition-colors hover:text-blue-700"
                    >
                      <span className="flex items-center gap-3 font-semibold text-slate-800">
                        <ToolIcon name={tool.iconName} className="h-4 w-4 text-blue-600 shrink-0" />
                        {t(tool.name)}
                      </span>
                      <ArrowRight className="h-4 w-4 text-slate-400 shrink-0" />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Image Tools */}
            <div className="rounded-2xl border border-slate-200 bg-slate-50/50 p-6">
              <div className="flex items-center justify-between gap-2">
                <h2 className="text-xl font-bold text-slate-900">
                  {t(UI_COPY.sections.imageTools)}
                </h2>
                <Link
                  to="/category/image"
                  className="text-xs font-semibold text-purple-700 hover:underline whitespace-nowrap"
                >
                  {t(UI_COPY.sections.viewAll)}
                </Link>
              </div>
              <p className="mt-1 text-sm text-slate-600">
                {t(CATEGORY_META.image.description)}
              </p>
              <ul className="mt-4 divide-y divide-slate-200/80">
                {imageTools.map((tool) => (
                  <li key={tool.id}>
                    <Link
                      to={`/tools/${tool.slug}`}
                      className="flex items-center justify-between gap-3 py-3 text-sm transition-colors hover:text-purple-700"
                    >
                      <span className="flex items-center gap-3 font-semibold text-slate-800">
                        <ToolIcon name={tool.iconName} className="h-4 w-4 text-purple-600 shrink-0" />
                        {t(tool.name)}
                      </span>
                      <ArrowRight className="h-4 w-4 text-slate-400 shrink-0" />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Text Tools */}
            <div className="rounded-2xl border border-slate-200 bg-slate-50/50 p-6">
              <div className="flex items-center justify-between gap-2">
                <h2 className="text-xl font-bold text-slate-900">
                  {t(UI_COPY.sections.textTools)}
                </h2>
                <Link
                  to="/category/text"
                  className="text-xs font-semibold text-blue-700 hover:underline whitespace-nowrap"
                >
                  {t(UI_COPY.sections.viewAll)}
                </Link>
              </div>
              <p className="mt-1 text-sm text-slate-600">
                {t(CATEGORY_META.text.description)}
              </p>
              <ul className="mt-4 divide-y divide-slate-200/80">
                {textTools.map((tool) => (
                  <li key={tool.id}>
                    <Link
                      to={`/tools/${tool.slug}`}
                      className="flex items-center justify-between gap-3 py-3 text-sm transition-colors hover:text-blue-700"
                    >
                      <span className="flex items-center gap-3 font-semibold text-slate-800">
                        <ToolIcon name={tool.iconName} className="h-4 w-4 text-blue-600 shrink-0" />
                        {t(tool.name)}
                      </span>
                      <ArrowRight className="h-4 w-4 text-slate-400 shrink-0" />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* HELPFUL TUTORIALS */}
        <section className="border-t border-slate-100 py-10 sm:py-12">
          <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
            <div>
              <h2 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
                {t(UI_COPY.sections.tutorialsTitle)}
              </h2>
              <p className="mt-1.5 text-sm text-slate-600 sm:text-base">
                {t(UI_COPY.sections.tutorialsSubtitle)}
              </p>
            </div>
            <Link
              to="/blog"
              className="inline-flex items-center gap-1 text-sm font-semibold text-blue-700 hover:text-blue-800 whitespace-nowrap"
            >
              {t(UI_COPY.sections.viewAll)}
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-7 grid grid-cols-1 gap-6 md:grid-cols-3">
            {BLOG_POSTS.map((post) => (
              <Link
                key={post.slug}
                to={`/blog/${post.slug}`}
                className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white transition-all duration-150 hover:-translate-y-0.5 hover:border-blue-300 hover:shadow-md"
              >
                <div className="aspect-[4/3] w-full overflow-hidden bg-gradient-to-br from-blue-50 to-purple-50">
                  <img
                    src={post.image}
                    alt={t(post.imageAlt)}
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                </div>
                <div className="flex flex-1 flex-col justify-between p-5">
                  <div>
                    <div className="flex items-center gap-2 text-xs text-slate-500">
                      <span className="font-semibold text-blue-700">{t(post.category)}</span>
                      <span aria-hidden="true">·</span>
                      <span>{post.readTimeMinutes} min read</span>
                    </div>
                    <h3 className="mt-2 text-base font-bold leading-snug text-slate-900 group-hover:text-blue-700">
                      {t(post.title)}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-600 line-clamp-2">
                      {t(post.excerpt)}
                    </p>
                  </div>
                  <div className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-blue-700">
                    <span>{t(UI_COPY.sections.readGuide)}</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* Ad Slot 4: Between Long-Form Content Sections */}
        <AdSlot slotId="rzk_between_content" />

        {/* WHY CHOOSE ROZKETOOLS */}
        <section className="border-t border-slate-100 py-10 sm:py-12">
          <div className="max-w-2xl">
            <h2 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
              {t(UI_COPY.sections.whyChooseTitle)}
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-600 sm:text-base">
              {lang === 'hi'
                ? 'सरल इंटरफ़ेस, तेज़ ब्राउज़र प्रोसेसिंग और पारदर्शी गोपनीयता के साथ निर्मित।'
                : 'Engineered for practical daily accuracy, mobile speed, and strict respect for your files and attention.'}
            </p>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {UI_COPY.whyChooseItems.map((item, index) => (
              <div
                key={index}
                className="rounded-2xl border border-slate-200 bg-white p-6"
              >
                <p className="font-mono text-xs font-bold text-blue-700">0{index + 1}.</p>
                <h3 className="mt-2 text-base font-bold text-slate-900">{t(item.title)}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{t(item.desc)}</p>
              </div>
            ))}
          </div>
        </section>

        {/* FAQ SECTION */}
        <section className="border-t border-slate-100 py-10 sm:py-12">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <h2 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
                {t(UI_COPY.sections.faqTitle)}
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                {lang === 'hi'
                  ? 'RozKeTools के उपयोग, गोपनीयता और मुफ़्त सेवाओं से जुड़े सामान्य प्रश्न।'
                  : 'Answers to common questions about free usage, browser privacy, Hindi support, and accuracy.'}
              </p>
              <Link
                to="/contact"
                className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-blue-700 hover:underline"
              >
                {t(UI_COPY.footer.contact)}
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
            <div className="lg:col-span-8">
              <FaqAccordion items={UI_COPY.homeFaqs} />
            </div>
          </div>
        </section>

        {/* Ad Slot 8: Before Footer */}
        <AdSlot slotId="rzk_before_footer" />
      </div>
    </div>
  );
}
