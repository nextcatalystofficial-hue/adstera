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
import { AdSlot } from '../components/AdSlot';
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
        <h1 className="text-2xl font-bold text-slate-900">Tool Not Found</h1>
        <p className="mt-2 text-sm text-slate-600">
          The requested tool page does not exist. Explore all 12 working tools below.
        </p>
        <Link
          to="/tools"
          className="mt-5 inline-flex rounded-xl bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-blue-700"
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
  const postResultSlotId =
    tool.category === 'image' || tool.category === 'pdf'
      ? 'rzk_below_image_result'
      : 'rzk_below_calc_result';

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      {/* Breadcrumb Navigation */}
      <nav aria-label="Breadcrumb" className="mb-5 flex flex-wrap items-center gap-1.5 text-xs text-slate-500">
        <Link to="/" className="hover:text-blue-700">
          {t(UI_COPY.nav.home)}
        </Link>
        <ChevronRight className="h-3.5 w-3.5 text-slate-300" />
        <Link to={`/category/${tool.category}`} className="hover:text-blue-700">
          {t(categoryInfo.label)}
        </Link>
        <ChevronRight className="h-3.5 w-3.5 text-slate-300" />
        <span className="font-medium text-slate-800">{t(tool.name)}</span>
      </nav>

      {/* Main 2-Column Responsive Layout (Workspace + Desktop Sidebar) */}
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
        <main className="lg:col-span-8">
          {/* Tool Header */}
          <div className="flex items-start gap-4">
            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-600 to-purple-600 text-white shadow-xs">
              <ToolIcon name={tool.iconName} className="h-6 w-6" />
            </span>
            <div>
              <h1 className="text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
                {t(tool.name)}
              </h1>
              <p className="mt-1.5 text-sm leading-relaxed text-slate-600 sm:text-base">
                {t(tool.longIntro)}
              </p>
            </div>
          </div>

          {/* Interactive Tool Card */}
          <section
            aria-label={t(tool.name)}
            className="mt-6 rounded-2xl border border-slate-200 bg-white p-5 shadow-xs sm:p-7"
          >
            {renderToolWorkspace(tool.id)}
          </section>

          {/* Post-Result Adsterra Slot (Safe spacing below results & downloads) */}
          <AdSlot slotId={postResultSlotId} className="mt-8" />

          {/* Instructions */}
          <section className="mt-10 rounded-2xl border border-slate-200 bg-slate-50/60 p-6">
            <h2 className="text-xl font-bold text-slate-900">
              {t(UI_COPY.common.instructions)}
            </h2>
            <ol className="mt-4 space-y-3 text-sm leading-relaxed text-slate-700">
              {tool.instructions.map((step, i) => (
                <li key={i} className="flex items-start gap-3">
                  <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-blue-100 font-mono text-xs font-bold text-blue-700">
                    {i + 1}
                  </span>
                  <span>{t(step)}</span>
                </li>
              ))}
            </ol>
          </section>

          {/* Tool FAQs */}
          <section className="mt-10">
            <h2 className="mb-4 text-xl font-bold text-slate-900">
              {t(UI_COPY.common.faqs)}
            </h2>
            <FaqAccordion items={tool.faqs} />
          </section>

          {/* Related Tools */}
          <section className="mt-12">
            <h2 className="mb-4 text-xl font-bold text-slate-900">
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
            <AdSlot slotId="rzk_desktop_sidebar" className="!my-0" />

            <div className="rounded-2xl border border-slate-200 bg-white p-5">
              <h3 className="text-sm font-bold text-slate-900">
                {lang === 'hi' ? 'लोकप्रिय टूल्स' : 'Popular Tools'}
              </h3>
              <ul className="mt-3 divide-y divide-slate-100">
                {TOOLS.filter((item) => item.id !== tool.id)
                  .slice(0, 7)
                  .map((item) => (
                    <li key={item.id}>
                      <Link
                        to={`/tools/${item.slug}`}
                        className="flex items-center gap-2.5 py-2.5 text-sm font-medium text-slate-700 transition-colors hover:text-blue-700"
                      >
                        <ToolIcon name={item.iconName} className="h-4 w-4 text-blue-600 shrink-0" />
                        <span className="truncate">{t(item.name)}</span>
                      </Link>
                    </li>
                  ))}
              </ul>
            </div>
          </div>
        </aside>
      </div>

      {/* Pre-Footer Ad Slot */}
      <AdSlot slotId="rzk_before_footer" className="mt-10" />
    </div>
  );
}
