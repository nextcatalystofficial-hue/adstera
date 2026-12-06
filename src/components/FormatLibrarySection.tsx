import { useState } from 'react';
import { Monitor, Power, SlidersHorizontal, Smartphone } from 'lucide-react';
import { FORMAT_KEYS } from '../config/ads.js';
import { FormatKey, useAdMaster } from '../context/AdMasterContext';
import { AdSlot, PopunderIntegration, SmartlinkButton } from './AdSlot.jsx';
import { hasRealAdCode } from '../utils/adScriptLoader';

interface FormatLibrarySectionProps {
  onEditFormat: (formatKey: FormatKey) => void;
}

export function FormatLibrarySection({ onEditFormat }: FormatLibrarySectionProps) {
  const { config, updateFormat } = useAdMaster();
  const [filter, setFilter] = useState<'all' | 'active' | 'banners' | 'high_impact'>('all');

  const highImpactKeys = new Set(['popunder', 'native_banner', 'social_bar', 'smartlink', 'incontent_native', 'sticky_bottom']);

  const visibleKeys = (FORMAT_KEYS as FormatKey[]).filter((key) => {
    const f = config.formats[key];
    if (filter === 'active') return f.enabled;
    if (filter === 'high_impact') return highImpactKeys.has(key);
    if (filter === 'banners') return !highImpactKeys.has(key);
    return true;
  });

  return (
    <section id="formats" className="scroll-mt-20 py-14">
      <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
        <div>
          <p className="font-mono text-xs font-semibold text-purple-400">
            Advanced Ad Format Library · 16 / 16 Replace-Ready Cards
          </p>
          <h2 className="mt-1 text-2xl font-extrabold text-white sm:text-3xl">
            All 16 Configurable Adsterra Formats
          </h2>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate-400">
            Every format includes a unique slot ID, exact recommended dimensions, desktop/mobile visibility toggles, independent enable/disable switch, and a dedicated code insertion preview mapped to <code className="font-mono text-blue-300">AD_MASTER_CODES</code>.
          </p>
        </div>

        <div className="inline-flex flex-wrap gap-1 rounded-xl border border-white/10 bg-[#0C101B] p-1">
          {[
            { id: 'all', label: 'All 16 Formats' },
            { id: 'high_impact', label: 'Native & Interactive' },
            { id: 'banners', label: 'Display Banners' },
            { id: 'active', label: 'Active Only' },
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setFilter(tab.id as typeof filter)}
              className={`min-h-[36px] rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap ${
                filter === tab.id
                  ? 'bg-blue-600 text-white'
                  : 'text-slate-400 hover:bg-white/5 hover:text-white'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2">
        {visibleKeys.map((key, idx) => {
          const fmt = config.formats[key];
          const hasTag = hasRealAdCode(fmt.code);

          return (
            <div
              key={key}
              className="glass-card flex flex-col justify-between rounded-2xl p-5 transition-colors hover:border-blue-500/35"
            >
              <div>
                {/* Card Header */}
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <div className="flex flex-wrap items-center gap-2 text-xs text-slate-400">
                      <span className="font-mono text-blue-400">
                        {String(idx + 1).padStart(2, '0')}. {fmt.id}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span className="font-mono text-purple-300">{fmt.dimensions}</span>
                    </div>
                    <h3 className="mt-1 text-lg font-bold text-white">{fmt.name}</h3>
                  </div>

                  <button
                    type="button"
                    onClick={() => updateFormat(key, { enabled: !fmt.enabled })}
                    className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-semibold transition-colors ${
                      fmt.enabled
                        ? 'border-emerald-500/30 bg-emerald-500/10 text-emerald-300 hover:bg-emerald-500/20'
                        : 'border-slate-700 bg-slate-800 text-slate-400 hover:text-white'
                    }`}
                  >
                    <Power className="h-3.5 w-3.5" />
                    {fmt.enabled ? 'Enabled' : 'Disabled'}
                  </button>
                </div>

                {/* Device Visibility Controls */}
                <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-y border-white/5 py-2.5 text-xs">
                  <div className="flex items-center gap-4">
                    <label className="inline-flex cursor-pointer items-center gap-1.5 text-slate-300">
                      <input
                        type="checkbox"
                        checked={fmt.desktopEnabled}
                        onChange={(e) =>
                          updateFormat(key, { desktopEnabled: e.target.checked })
                        }
                        className="h-3.5 w-3.5 accent-blue-500"
                      />
                      <Monitor className="h-3.5 w-3.5 text-blue-400" />
                      Desktop
                    </label>
                    <label className="inline-flex cursor-pointer items-center gap-1.5 text-slate-300">
                      <input
                        type="checkbox"
                        checked={fmt.mobileEnabled}
                        onChange={(e) =>
                          updateFormat(key, { mobileEnabled: e.target.checked })
                        }
                        className="h-3.5 w-3.5 accent-purple-500"
                      />
                      <Smartphone className="h-3.5 w-3.5 text-purple-400" />
                      Mobile
                    </label>
                  </div>

                  <span className="font-mono text-[11px] text-slate-500">
                    {hasTag ? 'Official Code Active' : 'Replace-Ready Slot'}
                  </span>
                </div>

                {/* Live Preview / Code Insertion Container */}
                <div className="mt-4">
                  {key === 'popunder' ? (
                    <PopunderIntegration />
                  ) : key === 'smartlink' ? (
                    <div className="rounded-xl border border-dashed border-purple-500/30 bg-[#070A12] p-4">
                      <p className="text-xs font-medium text-slate-300">
                        Ad Unit D Smartlink Preview ({config.smartlinks.enabled ? 'Enabled · Sponsored Link' : 'Disabled by Default'})
                      </p>
                      <div className="mt-3 flex flex-wrap gap-2.5">
                        <SmartlinkButton
                          target="mainOffer"
                          variant="primary"
                          showWhenDisabled
                          className="!min-h-[38px] !px-3.5 !text-xs"
                        />
                        <SmartlinkButton
                          target="secondaryCta"
                          variant="secondary"
                          showWhenDisabled
                          className="!min-h-[38px] !px-3.5 !text-xs"
                        />
                      </div>
                    </div>
                  ) : (
                    <AdSlot formatKey={key} previewOnly />
                  )}
                </div>
              </div>

              {/* Footer Row */}
              <div className="mt-4 flex items-center justify-between gap-2 pt-2 text-xs">
                <span className="truncate text-slate-400">{fmt.instructions}</span>
                <button
                  type="button"
                  onClick={() => onEditFormat(key)}
                  className="inline-flex shrink-0 items-center gap-1 font-semibold text-blue-400 hover:text-blue-300 whitespace-nowrap"
                >
                  <SlidersHorizontal className="h-3.5 w-3.5" />
                  Edit Code
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
