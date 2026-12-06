import { useState } from 'react';
import { BarChart3, Info, Monitor, Smartphone } from 'lucide-react';
import { FORMAT_KEYS, PLACEMENT_KEYS } from '../config/ads.js';
import { FormatKey, PlacementId, useAdMaster } from '../context/AdMasterContext';

const DEMO_SCENARIOS = {
  conservative: {
    label: 'Conservative UX (Demo)',
    impressions: '42,800',
    clicks: '684',
    rpm: '$1.35',
    revenue: '$57.78',
    note: 'Simulated placeholder illustrating low ad density during early SEO indexing.',
  },
  balanced: {
    label: 'Balanced Sustainable (Demo)',
    impressions: '118,400',
    clicks: '2,130',
    rpm: '$2.15',
    revenue: '$254.56',
    note: 'Simulated placeholder illustrating balanced viewability across tool results & native slots.',
  },
  international: {
    label: 'Tier-1 + India Mix (Demo)',
    impressions: '245,000',
    clicks: '4,655',
    rpm: '$3.40',
    revenue: '$833.00',
    note: 'Simulated placeholder illustrating mixed international + India organic search traffic.',
  },
};

export function PerformanceDashboard() {
  const { config } = useAdMaster();
  const [scenario, setScenario] = useState<keyof typeof DEMO_SCENARIOS>('balanced');

  const allSlots = (PLACEMENT_KEYS as PlacementId[]).map((id) => config.placements[id]);
  const totalSlots = allSlots.length;
  const activeSlots = allSlots.filter((s) => s.enabled).length;
  const disabledSlots = totalSlots - activeSlots;

  const activeFormats = (FORMAT_KEYS as FormatKey[]).filter(
    (k) => config.formats[k].enabled
  ).length;

  const desktopCapable = allSlots.filter((s) => s.desktopEnabled);
  const desktopActive = desktopCapable.filter((s) => s.enabled).length;
  const desktopCoverage =
    desktopCapable.length > 0 ? Math.round((desktopActive / desktopCapable.length) * 100) : 0;

  const mobileCapable = allSlots.filter((s) => s.mobileEnabled);
  const mobileActive = mobileCapable.filter((s) => s.enabled).length;
  const mobileCoverage =
    mobileCapable.length > 0 ? Math.round((mobileActive / mobileCapable.length) * 100) : 0;

  const overallCoverage = totalSlots > 0 ? Math.round((activeSlots / totalSlots) * 100) : 0;

  const demo = DEMO_SCENARIOS[scenario];

  return (
    <section id="performance" className="scroll-mt-20 py-14">
      <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
        <div>
          <p className="font-mono text-xs font-semibold text-blue-400">
            Live Inventory Coverage & Simulated Reporting Placeholders
          </p>
          <h2 className="mt-1 text-2xl font-extrabold text-white sm:text-3xl">
            Ad Performance & Coverage Dashboard
          </h2>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate-400">
            Top metrics reflect your live <code className="font-mono text-blue-300">AD_MASTER_CODES</code> inventory configuration in real time. Financial reporting cards below are explicitly marked <strong>DEMO DATA</strong> placeholders until you check your official Adsterra Publisher Dashboard.
          </p>
        </div>
      </div>

      {/* PART 1: REAL LIVE INVENTORY METRICS FROM AD_MASTER_CODES */}
      <div className="mt-8 grid grid-cols-2 gap-4 lg:grid-cols-4">
        <div className="glass-card rounded-2xl p-5">
          <p className="text-xs text-slate-400">Total Mapped Ad Slots</p>
          <p className="mt-2 font-mono text-3xl font-bold text-white tabular-nums">{totalSlots}</p>
          <p className="mt-1 text-[11px] text-slate-500">Across 6 page & device zones</p>
        </div>

        <div className="glass-card rounded-2xl p-5">
          <p className="text-xs text-slate-400">Active Ad Slots</p>
          <p className="mt-2 font-mono text-3xl font-bold text-emerald-400 tabular-nums">
            {activeSlots}
          </p>
          <p className="mt-1 text-[11px] text-slate-500">Live in AD_MASTER_CODES</p>
        </div>

        <div className="glass-card rounded-2xl p-5">
          <p className="text-xs text-slate-400">Disabled Ad Slots</p>
          <p className="mt-2 font-mono text-3xl font-bold text-slate-300 tabular-nums">
            {disabledSlots}
          </p>
          <p className="mt-1 text-[11px] text-slate-500">Available for A/B expansion</p>
        </div>

        <div className="glass-card rounded-2xl p-5">
          <p className="text-xs text-slate-400">Enabled Ad Formats</p>
          <p className="mt-2 font-mono text-3xl font-bold text-purple-400 tabular-nums">
            {activeFormats} / {FORMAT_KEYS.length}
          </p>
          <p className="mt-1 text-[11px] text-slate-500">Format library active count</p>
        </div>
      </div>

      {/* Placement Coverage Progress Bars */}
      <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-3">
        <div className="glass-panel rounded-2xl p-5">
          <div className="flex items-center justify-between text-xs">
            <span className="font-semibold text-slate-200">Overall Placement Coverage</span>
            <span className="font-mono font-bold text-blue-400 tabular-nums">{overallCoverage}%</span>
          </div>
          <div className="mt-2.5 h-2 w-full overflow-hidden rounded-full bg-slate-800">
            <div
              style={{ width: `${overallCoverage}%` }}
              className="h-full rounded-full bg-gradient-to-r from-blue-500 to-purple-500 transition-all duration-200"
            />
          </div>
          <p className="mt-2 text-[11px] text-slate-500">
            {activeSlots} of {totalSlots} mapped placement slots enabled
          </p>
        </div>

        <div className="glass-panel rounded-2xl p-5">
          <div className="flex items-center justify-between text-xs">
            <span className="inline-flex items-center gap-1.5 font-semibold text-slate-200">
              <Monitor className="h-3.5 w-3.5 text-blue-400" />
              Desktop Placement Coverage
            </span>
            <span className="font-mono font-bold text-blue-400 tabular-nums">{desktopCoverage}%</span>
          </div>
          <div className="mt-2.5 h-2 w-full overflow-hidden rounded-full bg-slate-800">
            <div
              style={{ width: `${desktopCoverage}%` }}
              className="h-full rounded-full bg-blue-500 transition-all duration-200"
            />
          </div>
          <p className="mt-2 text-[11px] text-slate-500">
            {desktopActive} of {desktopCapable.length} desktop-eligible slots active
          </p>
        </div>

        <div className="glass-panel rounded-2xl p-5">
          <div className="flex items-center justify-between text-xs">
            <span className="inline-flex items-center gap-1.5 font-semibold text-slate-200">
              <Smartphone className="h-3.5 w-3.5 text-purple-400" />
              Mobile Placement Coverage
            </span>
            <span className="font-mono font-bold text-purple-400 tabular-nums">{mobileCoverage}%</span>
          </div>
          <div className="mt-2.5 h-2 w-full overflow-hidden rounded-full bg-slate-800">
            <div
              style={{ width: `${mobileCoverage}%` }}
              className="h-full rounded-full bg-purple-500 transition-all duration-200"
            />
          </div>
          <p className="mt-2 text-[11px] text-slate-500">
            {mobileActive} of {mobileCapable.length} mobile-eligible slots active
          </p>
        </div>
      </div>

      {/* PART 2: CLEARLY LABELED DEMO DATA SIMULATED REVENUE ANALYTICS */}
      <div className="mt-6 glass-card rounded-2xl p-6">
        <div className="flex flex-col justify-between gap-4 border-b border-white/10 pb-4 lg:flex-row lg:items-center">
          <div>
            <div className="flex items-center gap-2 text-xs">
              <BarChart3 className="h-4 w-4 text-amber-400" />
              <span className="font-mono font-bold text-amber-300">
                DEMO DATA · SIMULATED ANALYTICS PLACEHOLDER
              </span>
            </div>
            <h3 className="mt-1 text-lg font-bold text-white">
              Revenue, Impressions, Clicks & RPM Preview
            </h3>
          </div>

          <div className="inline-flex flex-wrap gap-1 rounded-xl border border-white/10 bg-[#080B12] p-1">
            {(Object.keys(DEMO_SCENARIOS) as Array<keyof typeof DEMO_SCENARIOS>).map((key) => (
              <button
                key={key}
                type="button"
                onClick={() => setScenario(key)}
                className={`min-h-[34px] rounded-lg px-3 py-1 text-xs font-semibold transition-colors whitespace-nowrap ${
                  scenario === key
                    ? 'bg-purple-600 text-white'
                    : 'text-slate-400 hover:bg-white/5 hover:text-white'
                }`}
              >
                {DEMO_SCENARIOS[key].label}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-5 grid grid-cols-2 gap-4 lg:grid-cols-4">
          <div className="rounded-xl border border-white/10 bg-[#080B12] p-4">
            <p className="text-xs text-slate-400">Est. Revenue (DEMO DATA)</p>
            <p className="mt-1.5 font-mono text-2xl font-bold text-white tabular-nums">
              {demo.revenue}
            </p>
          </div>
          <div className="rounded-xl border border-white/10 bg-[#080B12] p-4">
            <p className="text-xs text-slate-400">Impressions (DEMO DATA)</p>
            <p className="mt-1.5 font-mono text-2xl font-bold text-blue-300 tabular-nums">
              {demo.impressions}
            </p>
          </div>
          <div className="rounded-xl border border-white/10 bg-[#080B12] p-4">
            <p className="text-xs text-slate-400">Clicks (DEMO DATA)</p>
            <p className="mt-1.5 font-mono text-2xl font-bold text-purple-300 tabular-nums">
              {demo.clicks}
            </p>
          </div>
          <div className="rounded-xl border border-white/10 bg-[#080B12] p-4">
            <p className="text-xs text-slate-400">Effective RPM (DEMO DATA)</p>
            <p className="mt-1.5 font-mono text-2xl font-bold text-emerald-300 tabular-nums">
              {demo.rpm}
            </p>
          </div>
        </div>

        <div className="mt-4 flex items-start gap-2.5 rounded-xl border border-amber-500/20 bg-amber-500/5 px-4 py-3 text-xs leading-relaxed text-amber-200/90">
          <Info className="mt-0.5 h-4 w-4 shrink-0 text-amber-400" />
          <p>
            <strong>DEMO DATA Disclaimer:</strong> {demo.note} These figures are illustrative UI placeholders only and do not represent live Adsterra API data or guaranteed earnings. Actual earnings depend on organic traffic quality, geography, advertiser bids, and viewability inside your official Adsterra Publisher account.
          </p>
        </div>
      </div>
    </section>
  );
}
