import { useMemo } from 'react';
import { ArrowRight, ChevronRight } from 'lucide-react';
import { Link } from '../context/RouterContext';
import { useLanguage } from '../context/LanguageContext';
import { BLOG_POSTS, getBlogBySlug } from '../data/blogData';
import { getToolById } from '../data/toolsData';
import { UI_COPY } from '../data/uiCopy';
import { AdSlot } from '../components/AdSlot.jsx';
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
      <nav aria-label="Breadcrumb" className="mb-4 flex items-center gap-1.5 text-xs text-slate-400">
        <Link to="/" className="hover:text-blue-400">
          {t(UI_COPY.nav.home)}
        </Link>
        <ChevronRight className="h-3.5 w-3.5 text-slate-600" />
        <span className="font-medium text-slate-200">{t(UI_COPY.nav.blog)}</span>
      </nav>

      <h1 className="text-3xl font-extrabold tracking-tight text-white">
        {t(UI_COPY.sections.tutorialsTitle)}
      </h1>
      <p className="mt-2 max-w-2xl text-sm text-slate-400 sm:text-base">
        {t(UI_COPY.sections.tutorialsSubtitle)}
      </p>

      <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
        {BLOG_POSTS.map((post) => (
          <Link
            key={post.slug}
            to={`/blog/${post.slug}`}
            className="glass-card group flex flex-col overflow-hidden rounded-2xl transition-all duration-150 hover:-translate-y-0.5 hover:border-blue-500/40"
          >
            <div className="aspect-[4/3] w-full overflow-hidden bg-[#0E1320]">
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
                <div className="flex items-center gap-2 text-xs text-slate-400">
                  <span className="font-semibold text-blue-400">{t(post.category)}</span>
                  <span aria-hidden="true">·</span>
                  <span>{post.publishedDate}</span>
                  <span aria-hidden="true">·</span>
                  <span>{post.readTimeMinutes} min read</span>
                </div>
                <h2 className="mt-2 text-lg font-bold leading-snug text-white group-hover:text-blue-400">
                  {t(post.title)}
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-slate-400">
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

      <div className="mt-10 space-y-4">
        <AdSlot slotId="rzk_blog_before_footer" />
        <AdSlot slotId="rzk_mob_before_footer" />
      </div>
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
        <h1 className="text-2xl font-bold text-white">Tutorial Not Found</h1>
        <Link
          to="/blog"
          className="mt-5 inline-flex rounded-xl bg-gradient-to-r from-blue-600 to-purple-600 px-5 py-2.5 text-sm font-semibold text-white hover:from-blue-500 hover:to-purple-500"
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
      <nav aria-label="Breadcrumb" className="mb-5 flex flex-wrap items-center gap-1.5 text-xs text-slate-400">
        <Link to="/" className="hover:text-blue-400">
          {t(UI_COPY.nav.home)}
        </Link>
        <ChevronRight className="h-3.5 w-3.5 text-slate-600" />
        <Link to="/blog" className="hover:text-blue-400">
          {t(UI_COPY.nav.blog)}
        </Link>
        <ChevronRight className="h-3.5 w-3.5 text-slate-600" />
        <span className="truncate font-medium text-slate-200">{t(post.title)}</span>
      </nav>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
        <article className="lg:col-span-8">
          <div className="flex items-center gap-2 text-xs text-slate-400">
            <span className="font-semibold text-blue-400">{t(post.category)}</span>
            <span aria-hidden="true">·</span>
            <span>{post.publishedDate}</span>
            <span aria-hidden="true">·</span>
            <span>{post.readTimeMinutes} min read</span>
          </div>

          <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
            {t(post.title)}
          </h1>

          {/* Blog Slot 1: Below Article Title */}
          <AdSlot slotId="rzk_blog_below_title" className="mt-5" />

          <p className="mt-5 text-base leading-relaxed text-slate-300">{t(post.excerpt)}</p>

          {/* Blog Slot 2: After Introduction */}
          <AdSlot slotId="rzk_blog_after_intro" className="mt-5" />

          <div className="mt-6 aspect-[16/9] w-full overflow-hidden rounded-2xl border border-white/10 bg-[#0D111C]">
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
                  <h2 className="text-xl font-bold text-white">{t(section.heading)}</h2>
                  {section.paragraphs.map((p, pIdx) => (
                    <p key={pIdx} className="text-base leading-relaxed text-slate-300">
                      {t(p)}
                    </p>
                  ))}
                  {linkedTool && (
                    <div className="pt-1">
                      <Link
                        to={`/tools/${linkedTool.slug}`}
                        className="inline-flex items-center gap-2 rounded-xl border border-blue-500/30 bg-blue-500/15 px-4 py-2.5 text-sm font-semibold text-blue-300 transition-colors hover:bg-blue-500/25"
                      >
                        <span>
                          {lang === 'hi' ? `${t(linkedTool.name)} आज़माएं` : `Try ${t(linkedTool.name)}`}
                        </span>
                        <ArrowRight className="h-4 w-4" />
                      </Link>
                    </div>
                  )}

                  {/* Blog Slot 3: Between Content Sections */}
                  {idx === 0 && <AdSlot slotId="rzk_blog_between_sections" className="pt-3" />}
                </div>
              );
            })}
          </div>

          {/* Blog Slot 4: After Content */}
          <AdSlot slotId="rzk_blog_after_content" className="mt-8" />

          {/* Blog Slot 5: Before Related Posts / Tools */}
          <AdSlot slotId="rzk_blog_before_related" className="mt-6" />

          {/* Related Tools */}
          {relatedTools.length > 0 && (
            <section className="mt-10 border-t border-white/10 pt-8">
              <h2 className="mb-4 text-xl font-bold text-white">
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
            <AdSlot slotId="rzk_desk_sticky_sidebar" />
            <AdSlot slotId="rzk_desk_right_sidebar" />

            <div className="glass-card rounded-2xl p-5">
              <h3 className="text-sm font-bold text-white">
                {lang === 'hi' ? 'अन्य ट्यूटोरियल' : 'More Helpful Guides'}
              </h3>
              <ul className="mt-3 divide-y divide-white/5">
                {BLOG_POSTS.filter((p) => p.slug !== post.slug).map((other) => (
                  <li key={other.slug} className="py-3">
                    <Link
                      to={`/blog/${other.slug}`}
                      className="text-sm font-semibold text-slate-300 hover:text-blue-400"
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

      {/* Blog Slot 6: Before Footer (Desktop 728x90 / Mobile 320x50) */}
      <div className="mt-10 space-y-4">
        <AdSlot slotId="rzk_blog_before_footer" />
        <AdSlot slotId="rzk_mob_before_footer" />
      </div>
    </div>
  );
}
