import { RouterProvider, useRouter } from './context/RouterContext';
import { LanguageProvider } from './context/LanguageContext';
import { AdManagerProvider } from './context/AdManagerContext';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { AdSlot, AdsterraGlobalScripts } from './components/AdSlot';
import { HomePage } from './pages/HomePage';
import { AllToolsPage } from './pages/AllToolsPage';
import { ToolPage } from './pages/ToolPage';
import { BlogDetailPage, BlogListPage } from './pages/BlogPage';
import { LegalPage } from './pages/LegalPages';
import { AdManagerPage } from './pages/AdManagerPage';
import { ToolCategory } from './types';

const VALID_CATEGORIES = new Set<ToolCategory>([
  'calculators',
  'student',
  'image',
  'text',
  'pdf',
  'converters',
]);

function AppRoutes() {
  const { pathname } = useRouter();
  const cleanPath = pathname !== '/' ? pathname.replace(/\/+$/, '') : '/';

  if (cleanPath === '/') {
    return <HomePage />;
  }
  if (cleanPath === '/tools') {
    return <AllToolsPage initialCategory="all" />;
  }
  if (cleanPath.startsWith('/category/')) {
    const cat = cleanPath.replace('/category/', '') as ToolCategory;
    return <AllToolsPage initialCategory={VALID_CATEGORIES.has(cat) ? cat : 'all'} />;
  }
  if (cleanPath.startsWith('/tools/')) {
    const slug = cleanPath.replace('/tools/', '');
    return <ToolPage slug={slug} />;
  }
  if (cleanPath === '/blog') {
    return <BlogListPage />;
  }
  if (cleanPath.startsWith('/blog/')) {
    const slug = cleanPath.replace('/blog/', '');
    return <BlogDetailPage slug={slug} />;
  }
  if (cleanPath === '/ad-manager') {
    return <AdManagerPage />;
  }
  if (cleanPath === '/about') {
    return <LegalPage type="about" />;
  }
  if (cleanPath === '/contact') {
    return <LegalPage type="contact" />;
  }
  if (cleanPath === '/privacy-policy') {
    return <LegalPage type="privacy" />;
  }
  if (cleanPath === '/terms') {
    return <LegalPage type="terms" />;
  }
  if (cleanPath === '/disclaimer') {
    return <LegalPage type="disclaimer" />;
  }
  if (cleanPath === '/cookie-policy') {
    return <LegalPage type="cookies" />;
  }

  return <HomePage />;
}

function AppShell() {
  const { pathname } = useRouter();
  const isAdManager = pathname.startsWith('/ad-manager');

  return (
    <div className="flex min-h-screen flex-col bg-white text-slate-900">
      <Header />

      {/* Ad Slot 1: Below website navigation (omitted on /ad-manager admin page) */}
      {!isAdManager && (
        <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
          <AdSlot slotId="rzk_below_nav" className="!my-3" />
        </div>
      )}

      <div className="flex-1">
        <AppRoutes />
      </div>

      <Footer />
      <AdsterraGlobalScripts />
    </div>
  );
}

export default function App() {
  return (
    <RouterProvider>
      <LanguageProvider>
        <AdManagerProvider>
          <AppShell />
        </AdManagerProvider>
      </LanguageProvider>
    </RouterProvider>
  );
}
