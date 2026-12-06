import { RouterProvider, useRouter } from './context/RouterContext';
import { LanguageProvider } from './context/LanguageContext';
import { AdMasterProvider } from './context/AdMasterContext';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { AdSlot, FixedSocialBar, TopAdvertisementZones } from './components/AdSlot.jsx';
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
    <div className="flex min-h-screen flex-col overflow-x-hidden bg-[#07090F] text-slate-100">
      {/* Optional Above-Navigation Content Slot (configurable in AD_MASTER_CODES) */}
      {!isAdManager && (
        <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
          <AdSlot slotId="rzk_home_above_nav" className="my-2" />
        </div>
      )}

      <Header />

      {/* Top Advertisement Zones (728x90, 320x50, 970x90, Native, Responsive) */}
      {!isAdManager && <TopAdvertisementZones />}

      <div className="flex-1">
        <AppRoutes />
      </div>

      <Footer />

      {/* Fixed Bottom Social Bar with safe mobile & desktop clearance */}
      <FixedSocialBar />
    </div>
  );
}

export default function App() {
  return (
    <RouterProvider>
      <LanguageProvider>
        <AdMasterProvider>
          <AppShell />
        </AdMasterProvider>
      </LanguageProvider>
    </RouterProvider>
  );
}
