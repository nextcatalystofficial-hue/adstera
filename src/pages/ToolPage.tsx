import { useMemo } from 'react';
import { ChevronRight } from 'lucide-react';
import { Link } from '../context/RouterContext';
import { useLanguage } from '../context/LanguageContext';
import { CATEGORY_META, getToolById, getToolBySlug, TOOLS } from '../data/toolsData';
import { UI_COPY } from '../data/uiCopy';
import { ToolId } from '../types';
import { ToolIcon } from '../components/ToolIcon';
import { ToolCard } from '../components/ToolCard';
import { FaqAccordion } from '../components/FaqAccordion';
import { AdSlot } from '../components/AdSlot.jsx';
import { useSeo } from '../hooks/useSeo';

import { PercentageCalculator } from '../tools/PercentageCalculator';
import { AgeCalculator } from '../tools/AgeCalculator';
import { GstCalculator } from '../tools/GstCalculator';
import { MarksCalculator } from '../tools/MarksCalculator';
import { AttendanceCalculator } from '../tools/AttendanceCalculator';
import { WordCounter } from '../tools/WordCounter';
import { CharacterCounter } from '../tools/CharacterCounter';
import { TextCaseConverter } from '../tools/TextCaseConverter';
import { ImageCompressor } from '../tools/ImageCompressor';
import { ImageResizer } from '../tools/ImageResizer';
import { UnitConverter } from '../tools/UnitConverter';
import { PdfUtilities } from '../tools/PdfUtilities';

function renderToolWorkspace(id: ToolId) {
  switch (id) {
    case 'percentage-calculator':
      return <PercentageCalculator />;
    case 'age-calculator':
      return <AgeCalculator />;
    case 'gst-calculator':
      return <GstCalculator />;
    case 'marks-calculator':
      return <MarksCalculator />;
    case 'attendance-calculator':
      return <AttendanceCalculator />;
    case 'word-counter':
      return <WordCounter />;
    case 'character-counter':
      return <CharacterCounter />;
    case 'text-case-converter':
      return <TextCaseConverter />;
    case 'image-compressor':
      return <ImageCompressor />;
    case 'image-resizer':
      return <ImageResizer />;
    case 'unit-converter':
      return <UnitConverter />;
    case 'pdf-utilities':
      return <PdfUtilities />;
  }
}

export function ToolPage({ slug }: { slug: string }) {
  const { lang, t } = useLanguage();
  const tool = getToolBySlug(slug);

  const jsonLd = useMemo(() => {
    if (!tool) return undefined;
    return [
      {
        '@context': 'https://schema.org',
        '@type': 'SoftwareApplication',
        name: tool.name[lang],
        applicationCategory: 'UtilitiesApplication',
        operatingSystem: 'All',
        description: tool.seoDescription[lang],
        offers: {
          '@type': 'Offer',
          price: '0',
          priceCurrency: 'USD',
        },
      },
      {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${window.location.origin}/` },
          {
            '@type': 'ListItem',
            position: 2,
            name: CATEGORY_META[tool.category].label[lang],
            item: `${window.location.origin}/category/${tool.category}`,
          },
          {
            '@type': 'ListItem',
            position: 3,
            name: tool.name[lang],
            item: `${window.location.origin}/tools/${tool.slug}`,
          },
        ],
      },
      {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: tool.faqs.map((f) => ({
          '@type': 'Question',
          name: f.question[lang],
          acceptedAnswer: { '@type': 'Answer', text: f.answer[lang] },
        })),
      },
    ];
  }, [tool, lang]);

  useSeo({
    title: tool ? t(tool.seoTitle) : 'Tool Not Found | RozKeTools',
    description: tool ? t(tool.seoDescription) : 'Browse free online tools on RozKeTools.',
    canonicalPath: tool ? `/tools/${tool.slug}` : '/tools',
    jsonLd,
  });

  if (!tool) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-16 text-center">
        <h1 className="text-2xl font-bold text-white">Tool Not Found</h1>
        <p className="mt-2 text-sm text-slate-400">
          The requested tool page does not exist. Explore all 12 working tools below.
        </p>
        <Link
          to="/tools"
          className="mt-5 inline-flex rounded-xl bg-gradient-to-r from-blue-600 to-purple-600 px-5 py-2.5 text-sm font-semibold text-white hover:from-blue-500 hover:to-purple-500"
        >
          {t(UI_COPY.hero.exploreAll)}
        </Link>
      </div>
    );
  }

  const categoryInfo = CATEGORY_META[tool.category];
  const relatedTools = tool.relatedIds
    .map((id) => getToolById(id))
    .filter((item): item is NonNullable<typeof item> => Boolean(item));

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      {/* Tool Slot 1: Below Navigation */}
      <AdSlot slotId="rzk_tool_below_nav" className="mb-6" />

      {/* Breadcrumb Navigation */}
      <nav aria-label="Breadcrumb" className="mb-5 flex flex-wrap items-center gap-1.5 text-xs text-slate-400">
        <Link to="/" className="hover:text-blue-400">
          {t(UI_COPY.nav.home)}
        </Link>
        <ChevronRight className="h-3.5 w-3.5 text-slate-600" />
        <Link to={`/category/${tool.category}`} className="hover:text-blue-400">
          {t(categoryInfo.label)}
        </Link>
        <ChevronRight className="h-3.5 w-3.5 text-slate-600" />
        <span className="font-medium text-slate-200">{t(tool.name)}</span>
      </nav>

      {/* Main 2-Column Responsive Layout (Workspace + Desktop Sidebar) */}
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
        <main className="lg:col-span-8">
          {/* Tool Slot 2: Before Tool Title (Configurable) */}
          <AdSlot slotId="rzk_tool_before_title" className="mb-5" />

          {/* Tool Header */}
          <div className="flex items-start gap-4">
            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-600 to-purple-600 text-white shadow-lg shadow-blue-950/50">
              <ToolIcon name={tool.iconName} className="h-6 w-6" />
            </span>
            <div>
              <h1 className="text-2xl font-extrabold tracking-tight text-white sm:text-3xl">
                {t(tool.name)}
              </h1>
              <p className="mt-1.5 text-sm leading-relaxed text-slate-400 sm:text-base">
                {t(tool.longIntro)}
              </p>
            </div>
          </div>

          {/* Tool Slot 3: Below Tool Description (Configurable) */}
          <AdSlot slotId="rzk_tool_below_desc" className="mt-5" />

          {/* Tool Slot 4: Above Tool Interface (Configurable) */}
          <AdSlot slotId="rzk_tool_above_interface" className="mt-4" />

          {/* Interactive Tool Card */}
          <section
            aria-label={t(tool.name)}
            className="mt-6 glass-card rounded-2xl p-5 sm:p-7"
          >
            {renderToolWorkspace(tool.id)}
          </section>

          {/* Tool Slot 5 + Mobile Specific Slot: Below Tool Results */}
          <div className="mt-8 space-y-4">
            <AdSlot slotId="rzk_tool_below_results" />
            <AdSlot slotId="rzk_mob_below_results" />
          </div>

          {/* Instructions */}
          <section className="mt-10 glass-panel rounded-2xl p-6">
            <h2 className="text-xl font-bold text-white">
              {t(UI_COPY.common.instructions)}
            </h2>
            <ol className="mt-4 space-y-3 text-sm leading-relaxed text-slate-300">
              {tool.instructions.map((step, i) => (
                <li key={i} className="flex items-start gap-3">
                  <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-blue-500/30 bg-blue-500/15 font-mono text-xs font-bold text-blue-300">
                    {i + 1}
                  </span>
                  <span>{t(step)}</span>
                </li>
              ))}
            </ol>
          </section>

          {/* Tool Slot 6: Between Instructions (Native Banner) */}
          <AdSlot slotId="rzk_tool_between_instructions" className="mt-8" />

          {/* Tool Slot 8: Before FAQ Section */}
          <AdSlot slotId="rzk_tool_before_faq" className="mt-6" />

          {/* Tool FAQs */}
          <section className="mt-8">
            <h2 className="mb-4 text-xl font-bold text-white">
              {t(UI_COPY.common.faqs)}
            </h2>
            <FaqAccordion items={tool.faqs} />
          </section>

          {/* Tool Slot 7 + Mobile Slot: Before / Between Related Tools */}
          <div className="mt-8 space-y-4">
            <AdSlot slotId="rzk_tool_between_related" />
            <AdSlot slotId="rzk_mob_before_related" />
          </div>

          {/* Related Tools */}
          <section className="mt-10">
            <h2 className="mb-4 text-xl font-bold text-white">
              {t(UI_COPY.common.relatedTools)}
            </h2>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {relatedTools.map((rel) => (
                <ToolCard key={rel.id} tool={rel} />
              ))}
            </div>
          </section>
        </main>

        {/* Desktop-Only Sidebar */}
        <aside className="hidden lg:col-span-4 lg:block">
          <div className="sticky top-20 space-y-6">
            <AdSlot slotId="rzk_desk_sticky_sidebar" />
            <AdSlot slotId="rzk_desk_right_sidebar" />

            <div className="glass-card rounded-2xl p-5">
              <h3 className="text-sm font-bold text-white">
                {lang === 'hi' ? 'लोकप्रिय टूल्स' : 'Popular Tools'}
              </h3>
              <ul className="mt-3 divide-y divide-white/5">
                {TOOLS.filter((item) => item.id !== tool.id)
                  .slice(0, 7)
                  .map((item) => (
                    <li key={item.id}>
                      <Link
                        to={`/tools/${item.slug}`}
                        className="flex items-center gap-2.5 py-2.5 text-sm font-medium text-slate-300 transition-colors hover:text-blue-400"
                      >
                        <ToolIcon name={item.iconName} className="h-4 w-4 text-blue-400 shrink-0" />
                        <span className="truncate">{t(item.name)}</span>
                      </Link>
                    </li>
                  ))}
              </ul>
            </div>

            <AdSlot slotId="rzk_desk_extra_rectangles" />
          </div>
        </aside>
      </div>

      {/* Tool Slot 9: Before Footer (Desktop 728x90 / Mobile 320x50) */}
      <div className="mt-10 space-y-4">
        <AdSlot slotId="rzk_tool_before_footer" />
        <AdSlot slotId="rzk_mob_before_footer" />
      </div>
    </div>
  );
}
