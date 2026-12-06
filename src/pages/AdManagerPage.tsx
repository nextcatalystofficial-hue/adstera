import { ChevronRight } from 'lucide-react';
import { Link, useRouter } from '../context/RouterContext';
import { AdManager } from '../components/AdManager.jsx';
import { PerformanceDashboard } from '../components/PerformanceDashboard';
import { useSeo } from '../hooks/useSeo';

export function AdManagerPage() {
  const { search } = useRouter();
  const params = new URLSearchParams(search);
  const tabParam = params.get('tab') || undefined;
  const formatParam = params.get('format') || undefined;
  const slotParam = params.get('slot') || undefined;

  useSeo({
    title: 'AD_MASTER_CODES Ad Manager | RozKeTools Premium Ad Cloud',
    description:
      'Centralized Adsterra configuration dashboard managing all 16 formats, 39 placement slots, Smartlinks, Popunder, and Social Bar.',
    canonicalPath: '/ad-manager',
    noIndex: true,
  });

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <nav aria-label="Breadcrumb" className="mb-2 flex items-center gap-1.5 text-xs text-slate-400">
        <Link to="/" className="hover:text-blue-400">
          Home
        </Link>
        <ChevronRight className="h-3.5 w-3.5 text-slate-600" />
        <span className="font-medium text-slate-200">Ad Manager (AD_MASTER_CODES)</span>
      </nav>

      <AdManager
        initialTab={tabParam || (slotParam ? 'placements' : 'formats')}
        initialFormat={formatParam}
        initialSlot={slotParam}
      />

      <div className="border-t border-white/10">
        <PerformanceDashboard />
      </div>
    </div>
  );
}
