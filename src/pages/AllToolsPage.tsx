import { useEffect, useMemo, useState } from 'react';
import { ChevronRight, Search } from 'lucide-react';
import { Link, useRouter } from '../context/RouterContext';
import { useLanguage } from '../context/LanguageContext';
import { CATEGORY_META, getToolsByCategory, TOOLS } from '../data/toolsData';
import { UI_COPY } from '../data/uiCopy';
import { ToolCategory } from '../types';
import { ToolCard } from '../components/ToolCard';
import { AdSlot } from '../components/AdSlot';
import { useSeo } from '../hooks/useSeo';

interface AllToolsPageProps {
  initialCategory?: ToolCategory | 'all';
}

export function AllToolsPage({ initialCategory = 'all' }: AllToolsPageProps) {
  const { lang, t } = useLanguage();
  const { search } = useRouter();
  const [selectedCat, setSelectedCat] = useState<ToolCategory | 'all'>(initialCategory);
  const [query, setQuery] = useState('');

  useEffect(() => {
    setSelectedCat(initialCategory);
  }, [initialCategory]);

  useEffect(() => {
    const params = new URLSearchParams(search);
    const qParam = params.get('q');
    if (qParam !== null) {
      setQuery(qParam);
    }
  }, [search]);

  const catInfo = selectedCat !== 'all' ? CATEGORY_META[selectedCat] : null;

  useSeo({
    title: catInfo
      ? `${t(catInfo.label)} — Free Online Tools | RozKeTools`
      : lang === 'hi'
      ? 'सभी मुफ़्त ऑनलाइन टूल्स | RozKeTools'
      : 'All Free Online Tools — Calculators, Image, PDF & Text | RozKeTools',
    description: catInfo
      ? t(catInfo.description)
      : 'Browse all 12 free, browser-based online tools on RozKeTools: calculators, image compressor, resizer, PDF utilities, word counter, and unit converter.',
    canonicalPath: selectedCat === 'all' ? '/tools' : `/category/${selectedCat}`,
  });

  const filteredTools = useMemo(() => {
    const base = selectedCat === 'all' ? TOOLS : getToolsByCategory(selectedCat);
    const q = query.trim().toLowerCase();
    if (!q) return base;
    return base.filter(
      (tool) =>
        tool.name.en.toLowerCase().includes(q) ||
        tool.name.hi.toLowerCase().includes(q) ||
        tool.shortDesc.en.toLowerCase().includes(q) ||
        tool.keywords.some((k) => k.toLowerCase().includes(q))
    );
  }, [selectedCat, query]);

  const categoryTabs: { id: ToolCategory | 'all'; label: string }[] = [
    { id: 'all', label: t(UI_COPY.nav.allTools) },
    { id: 'calculators', label: t(CATEGORY_META.calculators.label) },
    { id: 'student', label: t(CATEGORY_META.student.label) },
    { id: 'image', label: t(CATEGORY_META.image.label) },
    { id: 'text', label: t(CATEGORY_META.text.label) },
    { id: 'pdf', label: t(CATEGORY_META.pdf.label) },
    { id: 'converters', label: t(CATEGORY_META.converters.label) },
  ];

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      {/* Breadcrumb */}
      <nav aria-label="Breadcrumb" className="mb-4 flex items-center gap-1.5 text-xs text-slate-500">
        <Link to="/" className="hover:text-blue-700">
          {t(UI_COPY.nav.home)}
        </Link>
        <ChevronRight className="h-3.5 w-3.5 text-slate-300" />
        <span className="font-medium text-slate-800">
          {catInfo ? t(catInfo.label) : t(UI_COPY.nav.allTools)}
        </span>
      </nav>

      {/* Page Heading */}
      <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
        <div>
          <h1 className="text-3xl font-extrabold tracking-tight text-slate-900">
            {catInfo ? t(catInfo.label) : t(UI_COPY.nav.allTools)}
          </h1>
          <p className="mt-2 max-w-2xl text-sm text-slate-600 sm:text-base">
            {catInfo
              ? t(catInfo.description)
              : lang === 'hi'
              ? 'रोज़मर्रा के काम के लिए सभी मुफ़्त और तेज़ ऑनलाइन टूल्स एक ही स्थान पर।'
              : 'Explore our complete directory of fast, free online tools crafted for everyday productivity.'}
          </p>
        </div>

        <div className="relative w-full md:w-80">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={t(UI_COPY.hero.searchPlaceholder)}
            className="h-11 w-full rounded-xl border border-slate-300 bg-white pl-10 pr-4 text-sm text-slate-900 focus:border-blue-600 focus:ring-2 focus:ring-blue-100 focus:outline-none"
          />
        </div>
      </div>

      {/* Category Filter Tabs */}
      <div className="mt-6 flex flex-wrap gap-1.5 rounded-xl bg-slate-100 p-1.5">
        {categoryTabs.map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => setSelectedCat(tab.id)}
            className={`min-h-[38px] rounded-lg px-3.5 py-1.5 text-xs font-semibold transition-colors sm:text-sm whitespace-nowrap ${
              selectedCat === tab.id
                ? 'bg-white text-blue-700 shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Responsive In-Feed Ad Slot */}
      <AdSlot slotId="rzk_responsive_infeed" />

      {/* Tools Grid */}
      {filteredTools.length === 0 ? (
        <div className="mt-8 rounded-2xl border border-slate-200 bg-slate-50 px-6 py-12 text-center">
          <p className="text-sm text-slate-600">{t(UI_COPY.common.noToolsFound)}</p>
          <button
            type="button"
            onClick={() => {
              setQuery('');
              setSelectedCat('all');
            }}
            className="mt-4 rounded-xl bg-blue-600 px-4 py-2 text-xs font-semibold text-white hover:bg-blue-700"
          >
            {t(UI_COPY.common.reset)}
          </button>
        </div>
      ) : (
        <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {filteredTools.map((tool) => (
            <ToolCard key={tool.id} tool={tool} />
          ))}
        </div>
      )}

      <AdSlot slotId="rzk_before_footer" />
    </div>
  );
}
