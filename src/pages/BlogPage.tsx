import { useMemo } from 'react';
import { ArrowRight, ChevronRight } from 'lucide-react';
import { Link } from '../context/RouterContext';
import { useLanguage } from '../context/LanguageContext';
import { BLOG_POSTS, getBlogBySlug } from '../data/blogData';
import { getToolById } from '../data/toolsData';
import { UI_COPY } from '../data/uiCopy';
import { AdSlot } from '../components/AdSlot';
import { ToolCard } from '../components/ToolCard';
import { useSeo } from '../hooks/useSeo';

export function BlogListPage() {
  const { lang, t } = useLanguage();

  useSeo({
    title:
      lang === 'hi'
        ? 'उपयोगी ट्यूटोरियल और ब्लॉग | RozKeTools'
        : 'Helpful Tutorials & Guides — Student, GST & Web Tips | RozKeTools Blog',
    description:
      'Original practical tutorials explaining CBSE marks percentage, Indian GST exclusive/inclusive billing, and private browser image optimization.',
    canonicalPath: '/blog',
  });

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <nav aria-label="Breadcrumb" className="mb-4 flex items-center gap-1.5 text-xs text-slate-500">
        <Link to="/" className="hover:text-blue-700">
          {t(UI_COPY.nav.home)}
        </Link>
        <ChevronRight className="h-3.5 w-3.5 text-slate-300" />
        <span className="font-medium text-slate-800">{t(UI_COPY.nav.blog)}</span>
      </nav>

      <h1 className="text-3xl font-extrabold tracking-tight text-slate-900">
        {t(UI_COPY.sections.tutorialsTitle)}
      </h1>
      <p className="mt-2 max-w-2xl text-sm text-slate-600 sm:text-base">
        {t(UI_COPY.sections.tutorialsSubtitle)}
      </p>

      <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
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
                  <span>{post.publishedDate}</span>
                  <span aria-hidden="true">·</span>
                  <span>{post.readTimeMinutes} min read</span>
                </div>
                <h2 className="mt-2 text-lg font-bold leading-snug text-slate-900 group-hover:text-blue-700">
                  {t(post.title)}
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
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

      <AdSlot slotId="rzk_before_footer" className="mt-10" />
    </div>
  );
}

export function BlogDetailPage({ slug }: { slug: string }) {
  const { lang, t } = useLanguage();
  const post = getBlogBySlug(slug);

  const jsonLd = useMemo(() => {
    if (!post) return undefined;
    return {
      '@context': 'https://schema.org',
      '@type': 'Article',
      headline: post.title[lang],
      description: post.seoDescription[lang],
      datePublished: post.publishedDate,
      publisher: {
        '@type': 'Organization',
        name: 'RozKeTools',
      },
    };
  }, [post, lang]);

  useSeo({
    title: post ? t(post.seoTitle) : 'Article Not Found | RozKeTools',
    description: post ? t(post.seoDescription) : 'Practical tutorials on RozKeTools.',
    canonicalPath: post ? `/blog/${post.slug}` : '/blog',
    jsonLd,
  });

  if (!post) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-16 text-center">
        <h1 className="text-2xl font-bold text-slate-900">Tutorial Not Found</h1>
        <Link
          to="/blog"
          className="mt-5 inline-flex rounded-xl bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-blue-700"
        >
          Back to Tutorials
        </Link>
      </div>
    );
  }

  const relatedTools = post.relatedToolIds
    .map((id) => getToolById(id))
    .filter((x): x is NonNullable<typeof x> => Boolean(x));

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <nav aria-label="Breadcrumb" className="mb-5 flex flex-wrap items-center gap-1.5 text-xs text-slate-500">
        <Link to="/" className="hover:text-blue-700">
          {t(UI_COPY.nav.home)}
        </Link>
        <ChevronRight className="h-3.5 w-3.5 text-slate-300" />
        <Link to="/blog" className="hover:text-blue-700">
          {t(UI_COPY.nav.blog)}
        </Link>
        <ChevronRight className="h-3.5 w-3.5 text-slate-300" />
        <span className="truncate font-medium text-slate-800">{t(post.title)}</span>
      </nav>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
        <article className="lg:col-span-8">
          <div className="flex items-center gap-2 text-xs text-slate-500">
            <span className="font-semibold text-blue-700">{t(post.category)}</span>
            <span aria-hidden="true">·</span>
            <span>{post.publishedDate}</span>
            <span aria-hidden="true">·</span>
            <span>{post.readTimeMinutes} min read</span>
          </div>

          <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
            {t(post.title)}
          </h1>
          <p className="mt-3 text-base leading-relaxed text-slate-600">{t(post.excerpt)}</p>

          <div className="mt-6 aspect-[16/9] w-full overflow-hidden rounded-2xl border border-slate-200 bg-slate-100">
            <img
              src={post.image}
              alt={t(post.imageAlt)}
              referrerPolicy="no-referrer"
              className="h-full w-full object-cover"
            />
          </div>

          <div className="mt-8 space-y-8">
            {post.sections.map((section, idx) => {
              const linkedTool = section.relatedToolId ? getToolById(section.relatedToolId) : null;
              return (
                <div key={idx} className="space-y-3">
                  <h2 className="text-xl font-bold text-slate-900">{t(section.heading)}</h2>
                  {section.paragraphs.map((p, pIdx) => (
                    <p key={pIdx} className="text-base leading-relaxed text-slate-700">
                      {t(p)}
                    </p>
                  ))}
                  {linkedTool && (
                    <div className="pt-1">
                      <Link
                        to={`/tools/${linkedTool.slug}`}
                        className="inline-flex items-center gap-2 rounded-xl border border-blue-200 bg-blue-50/70 px-4 py-2.5 text-sm font-semibold text-blue-700 transition-colors hover:bg-blue-100/70"
                      >
                        <span>
                          {lang === 'hi' ? `${t(linkedTool.name)} आज़माएं` : `Try ${t(linkedTool.name)}`}
                        </span>
                        <ArrowRight className="h-4 w-4" />
                      </Link>
                    </div>
                  )}

                  {/* Ad Slot 7: In-Article placement after first section */}
                  {idx === 0 && <AdSlot slotId="rzk_in_article" className="pt-2" />}
                </div>
              );
            })}
          </div>

          {/* Related Tools */}
          {relatedTools.length > 0 && (
            <section className="mt-12 border-t border-slate-200 pt-8">
              <h2 className="mb-4 text-xl font-bold text-slate-900">
                {t(UI_COPY.common.relatedTools)}
              </h2>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                {relatedTools.map((tool) => (
                  <ToolCard key={tool.id} tool={tool} />
                ))}
              </div>
            </section>
          )}
        </article>

        {/* Desktop Sidebar */}
        <aside className="hidden lg:col-span-4 lg:block">
          <div className="sticky top-20 space-y-6">
            <AdSlot slotId="rzk_desktop_sidebar" className="!my-0" />
            <div className="rounded-2xl border border-slate-200 bg-white p-5">
              <h3 className="text-sm font-bold text-slate-900">
                {lang === 'hi' ? 'अन्य ट्यूटोरियल' : 'More Helpful Guides'}
              </h3>
              <ul className="mt-3 divide-y divide-slate-100">
                {BLOG_POSTS.filter((p) => p.slug !== post.slug).map((other) => (
                  <li key={other.slug} className="py-3">
                    <Link
                      to={`/blog/${other.slug}`}
                      className="text-sm font-semibold text-slate-800 hover:text-blue-700"
                    >
                      {t(other.title)}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </aside>
      </div>

      <AdSlot slotId="rzk_before_footer" className="mt-10" />
    </div>
  );
}
