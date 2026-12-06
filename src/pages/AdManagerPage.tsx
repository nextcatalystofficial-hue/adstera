import { useState } from 'react';
import { Check, ChevronRight, Copy, Download, RotateCcw, ShieldAlert, Sliders, Upload } from 'lucide-react';
import { Link } from '../context/RouterContext';
import { useAdManager } from '../context/AdManagerContext';
import { AD_DENSITY_PRESETS } from '../config/adsterraConfig';
import { AdSlotId } from '../types';
import { useSeo } from '../hooks/useSeo';

export function AdManagerPage() {
  const { settings, updateSettings, updateSlot, applyDensityPreset, resetSettings, importSettingsJson } =
    useAdManager();
  const [selectedSlotId, setSelectedSlotId] = useState<AdSlotId>('rzk_below_nav');
  const [copiedJson, setCopiedJson] = useState(false);
  const [importText, setImportText] = useState('');
  const [importFeedback, setImportFeedback] = useState<{ ok: boolean; msg: string } | null>(null);

  useSeo({
    title: 'Adsterra Ad Manager & Deployment Console | RozKeTools',
    description: 'Centralized Adsterra placement manager for RozKeTools publisher settings.',
    canonicalPath: '/ad-manager',
    noIndex: true,
  });

  const slotList = Object.values(settings.slots);
  const activeSlot = settings.slots[selectedSlotId];
  const enabledSlotCount = slotList.filter((s) => s.enabled).length;

  const handleCopyConfig = async () => {
    try {
      await navigator.clipboard.writeText(JSON.stringify(settings, null, 2));
      setCopiedJson(true);
      setTimeout(() => setCopiedJson(false), 1800);
    } catch {
      // ignore
    }
  };

  const handleDownloadJson = () => {
    const blob = new Blob([JSON.stringify(settings, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'rozketools-adsterra-config.json';
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleImport = () => {
    const res = importSettingsJson(importText);
    if (res.ok) {
      setImportFeedback({ ok: true, msg: 'Configuration imported and applied immediately.' });
      setImportText('');
    } else {
      setImportFeedback({ ok: false, msg: res.error || 'Import failed.' });
    }
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <nav aria-label="Breadcrumb" className="mb-4 flex items-center gap-1.5 text-xs text-slate-500">
        <Link to="/" className="hover:text-blue-700">
          Home
        </Link>
        <ChevronRight className="h-3.5 w-3.5 text-slate-300" />
        <span className="font-medium text-slate-800">Adsterra Ad Manager</span>
      </nav>

      {/* Header */}
      <div className="flex flex-col justify-between gap-4 border-b border-slate-200 pb-6 md:flex-row md:items-end">
        <div>
          <p className="text-xs font-semibold text-purple-700">Publisher Control Panel · No-Code Management</p>
          <h1 className="mt-1 text-3xl font-extrabold tracking-tight text-slate-900">
            Centralized Adsterra Monetization System
          </h1>
          <p className="mt-2 max-w-3xl text-sm text-slate-600">
            Configure all 10 responsive ad slots, test sustainable density presets, paste official Adsterra tags, and manage Google Analytics / Search Console tokens without editing source code.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={handleCopyConfig}
            className="inline-flex min-h-[42px] items-center gap-2 rounded-xl bg-blue-600 px-4 py-2 text-xs font-semibold text-white hover:bg-blue-700 whitespace-nowrap"
          >
            {copiedJson ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
            {copiedJson ? 'Config Copied' : 'Copy JSON Config'}
          </button>
          <button
            type="button"
            onClick={handleDownloadJson}
            className="inline-flex min-h-[42px] items-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 whitespace-nowrap"
          >
            <Download className="h-4 w-4" />
            Export JSON
          </button>
          <button
            type="button"
            onClick={resetSettings}
            className="inline-flex min-h-[42px] items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2 text-xs font-medium text-slate-600 hover:bg-slate-50 whitespace-nowrap"
          >
            <RotateCcw className="h-4 w-4" />
            Reset Defaults
          </button>
        </div>
      </div>

      {/* Master Switches & Summary Metrics */}
      <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-4">
        <div className="rounded-2xl border border-slate-200 bg-white p-5">
          <p className="text-xs font-medium text-slate-500">Global Ad Delivery</p>
          <div className="mt-2 flex items-center justify-between">
            <span className="text-lg font-bold text-slate-900">
              {settings.globalAdsEnabled ? 'Enabled' : 'Paused'}
            </span>
            <button
              type="button"
              onClick={() => updateSettings((p) => ({ ...p, globalAdsEnabled: !p.globalAdsEnabled }))}
              className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors ${
                settings.globalAdsEnabled
                  ? 'bg-emerald-600 text-white hover:bg-emerald-700'
                  : 'bg-slate-200 text-slate-700 hover:bg-slate-300'
              }`}
            >
              {settings.globalAdsEnabled ? 'Turn Off' : 'Turn On'}
            </button>
          </div>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5">
          <p className="text-xs font-medium text-slate-500">Empty Slot Preview Frames</p>
          <div className="mt-2 flex items-center justify-between">
            <span className="text-lg font-bold text-slate-900">
              {settings.showSlotPlaceholdersWhenEmpty ? 'Visible' : 'Hidden'}
            </span>
            <button
              type="button"
              onClick={() =>
                updateSettings((p) => ({
                  ...p,
                  showSlotPlaceholdersWhenEmpty: !p.showSlotPlaceholdersWhenEmpty,
                }))
              }
              className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors ${
                settings.showSlotPlaceholdersWhenEmpty
                  ? 'bg-blue-600 text-white hover:bg-blue-700'
                  : 'bg-slate-200 text-slate-700 hover:bg-slate-300'
              }`}
            >
              {settings.showSlotPlaceholdersWhenEmpty ? 'Hide Frames' : 'Show Frames'}
            </button>
          </div>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5">
          <p className="text-xs font-medium text-slate-500">Active Banner / Native Slots</p>
          <p className="mt-2 font-mono text-2xl font-bold text-blue-700 tabular-nums">
            {enabledSlotCount} / {slotList.length}
          </p>
          <p className="mt-0.5 text-[11px] text-slate-400">CLS-stabilized containers</p>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5">
          <p className="text-xs font-medium text-slate-500">Social Bar / Popunder</p>
          <p className="mt-2 text-sm font-semibold text-slate-800">
            Social Bar: {settings.socialBar.enabled ? 'On' : 'Off'} · Popunder:{' '}
            {settings.popunder.enabled ? 'On' : 'Off'}
          </p>
          <p className="mt-1 text-[11px] text-slate-400">Policy frequency-capped</p>
        </div>
      </div>

      {/* Density Presets */}
      <section className="mt-8 rounded-2xl border border-slate-200 bg-slate-50/60 p-6">
        <div className="flex items-center gap-2">
          <Sliders className="h-4.5 w-4.5 text-blue-600" />
          <h2 className="text-base font-bold text-slate-900">
            Advertising Density Testing Presets (Sustainable RPM vs. UX)
          </h2>
        </div>
        <p className="mt-1 text-xs text-slate-600">
          More ads do not automatically produce higher long-term revenue. Test these structured presets over 14-day periods alongside Google Analytics bounce rate and pages-per-session.
        </p>

        <div className="mt-4 grid grid-cols-1 gap-3 md:grid-cols-3">
          {(['conservative', 'balanced', 'growth'] as const).map((key) => {
            const preset = AD_DENSITY_PRESETS[key];
            return (
              <button
                key={key}
                type="button"
                onClick={() => applyDensityPreset(key)}
                className="flex flex-col items-start rounded-xl border border-slate-200 bg-white p-4 text-left transition-colors hover:border-blue-400 hover:bg-blue-50/30"
              >
                <span className="text-sm font-bold text-slate-900">{preset.label}</span>
                <span className="mt-1 text-xs leading-relaxed text-slate-600">{preset.summary}</span>
                <span className="mt-2 font-mono text-[11px] font-semibold text-blue-700 tabular-nums">
                  Enables {preset.enabledSlots.length} of 10 placements
                </span>
              </button>
            );
          })}
        </div>
      </section>

      {/* 10 Slot Editor */}
      <section className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <h2 className="mb-3 text-base font-bold text-slate-900">All 10 Configurable Ad Placements</h2>
          <div className="divide-y divide-slate-200 overflow-hidden rounded-2xl border border-slate-200 bg-white">
            {slotList.map((slot) => {
              const selected = slot.id === selectedSlotId;
              return (
                <button
                  key={slot.id}
                  type="button"
                  onClick={() => setSelectedSlotId(slot.id)}
                  className={`flex w-full items-center justify-between gap-3 px-4 py-3.5 text-left transition-colors ${
                    selected ? 'bg-blue-50/80' : 'hover:bg-slate-50'
                  }`}
                >
                  <div className="min-w-0">
                    <p className="truncate text-sm font-semibold text-slate-900">{slot.name}</p>
                    <p className="truncate font-mono text-[11px] text-slate-500">
                      {slot.id} · {slot.format === 'native_banner' ? 'Native' : 'Display'}
                    </p>
                  </div>
                  <span
                    className={`shrink-0 text-xs font-semibold ${
                      slot.enabled ? 'text-emerald-700' : 'text-slate-400'
                    }`}
                  >
                    {slot.enabled ? 'Active' : 'Off'}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Selected Slot Detail Form */}
        <div className="lg:col-span-7">
          <div className="rounded-2xl border border-slate-200 bg-white p-6">
            <div className="flex flex-wrap items-start justify-between gap-3 border-b border-slate-100 pb-4">
              <div>
                <p className="font-mono text-xs font-semibold text-blue-700">{activeSlot.id}</p>
                <h3 className="mt-0.5 text-xl font-bold text-slate-900">{activeSlot.name}</h3>
                <p className="mt-1 text-xs text-slate-600">{activeSlot.locationDescription}</p>
              </div>
              <label className="inline-flex cursor-pointer items-center gap-2 text-sm font-semibold text-slate-800">
                <input
                  type="checkbox"
                  checked={activeSlot.enabled}
                  onChange={(e) => updateSlot(activeSlot.id, { enabled: e.target.checked })}
                  className="h-4 w-4 accent-blue-600"
                />
                Slot Enabled
              </label>
            </div>

            <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label className="mb-1 block text-xs font-semibold text-slate-700">Ad Format</label>
                <select
                  value={activeSlot.format}
                  onChange={(e) =>
                    updateSlot(activeSlot.id, {
                      format: e.target.value as 'display_banner' | 'native_banner',
                    })
                  }
                  className="w-full min-h-[42px] rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm"
                >
                  <option value="display_banner">Display Banner (728x90 / 300x250 / 320x50)</option>
                  <option value="native_banner">Native Banner (Responsive)</option>
                </select>
              </div>

              <div className="flex flex-wrap items-center gap-5 pt-5">
                <label className="inline-flex items-center gap-2 text-sm text-slate-700">
                  <input
                    type="checkbox"
                    checked={activeSlot.desktopEnabled}
                    onChange={(e) => updateSlot(activeSlot.id, { desktopEnabled: e.target.checked })}
                    className="h-4 w-4 accent-blue-600"
                  />
                  Desktop
                </label>
                <label className="inline-flex items-center gap-2 text-sm text-slate-700">
                  <input
                    type="checkbox"
                    checked={activeSlot.mobileEnabled}
                    onChange={(e) => updateSlot(activeSlot.id, { mobileEnabled: e.target.checked })}
                    className="h-4 w-4 accent-blue-600"
                  />
                  Mobile
                </label>
                <label className="inline-flex items-center gap-2 text-sm text-slate-700">
                  <input
                    type="checkbox"
                    checked={activeSlot.lazyLoad}
                    onChange={(e) => updateSlot(activeSlot.id, { lazyLoad: e.target.checked })}
                    className="h-4 w-4 accent-blue-600"
                  />
                  Lazy Load
                </label>
              </div>

              <div>
                <label className="mb-1 block text-xs font-semibold text-slate-700">Desktop Size Label</label>
                <input
                  type="text"
                  value={activeSlot.desktopSize}
                  onChange={(e) => updateSlot(activeSlot.id, { desktopSize: e.target.value })}
                  className="w-full min-h-[42px] rounded-xl border border-slate-300 px-3 py-2 font-mono text-xs"
                />
              </div>

              <div>
                <label className="mb-1 block text-xs font-semibold text-slate-700">Mobile Size Label</label>
                <input
                  type="text"
                  value={activeSlot.mobileSize}
                  onChange={(e) => updateSlot(activeSlot.id, { mobileSize: e.target.value })}
                  className="w-full min-h-[42px] rounded-xl border border-slate-300 px-3 py-2 font-mono text-xs"
                />
              </div>

              <div>
                <label className="mb-1 block text-xs font-semibold text-slate-700">
                  Desktop Reserved Height (px — prevents CLS)
                </label>
                <input
                  type="number"
                  min="50"
                  max="600"
                  value={activeSlot.minHeightDesktop}
                  onChange={(e) =>
                    updateSlot(activeSlot.id, { minHeightDesktop: Number(e.target.value) || 90 })
                  }
                  className="w-full min-h-[42px] rounded-xl border border-slate-300 px-3 py-2 font-mono text-xs tabular-nums"
                />
              </div>

              <div>
                <label className="mb-1 block text-xs font-semibold text-slate-700">
                  Mobile Reserved Height (px — prevents CLS)
                </label>
                <input
                  type="number"
                  min="0"
                  max="400"
                  value={activeSlot.minHeightMobile}
                  onChange={(e) =>
                    updateSlot(activeSlot.id, { minHeightMobile: Number(e.target.value) || 50 })
                  }
                  className="w-full min-h-[42px] rounded-xl border border-slate-300 px-3 py-2 font-mono text-xs tabular-nums"
                />
              </div>
            </div>

            <div className="mt-4">
              <label className="mb-1 block text-xs font-semibold text-slate-700">
                Official Adsterra Script Embed Code (Paste directly from your Adsterra Publisher Dashboard)
              </label>
              <textarea
                rows={4}
                value={activeSlot.scriptSnippet}
                onChange={(e) => updateSlot(activeSlot.id, { scriptSnippet: e.target.value })}
                className="w-full rounded-xl border border-slate-300 bg-slate-50 p-3 font-mono text-xs text-slate-800 focus:border-blue-600 focus:bg-white focus:outline-none"
              />
              <p className="mt-1 text-[11px] text-slate-500">
                Leave the HTML comment placeholder untouched until your site is approved in Adsterra. Never fabricate publisher IDs or click scripts.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Social Bar & Popunder Global Controls */}
      <section className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
        {(['socialBar', 'popunder'] as const).map((key) => {
          const cfg = settings[key];
          const label = key === 'socialBar' ? 'Adsterra Social Bar' : 'Adsterra Popunder';
          return (
            <div key={key} className="rounded-2xl border border-slate-200 bg-white p-6">
              <div className="flex items-center justify-between">
                <h3 className="text-base font-bold text-slate-900">{label}</h3>
                <label className="inline-flex cursor-pointer items-center gap-2 text-xs font-semibold text-slate-700">
                  <input
                    type="checkbox"
                    checked={cfg.enabled}
                    onChange={(e) =>
                      updateSettings((p) => ({
                        ...p,
                        [key]: { ...p[key], enabled: e.target.checked },
                      }))
                    }
                    className="h-4 w-4 accent-blue-600"
                  />
                  Enabled
                </label>
              </div>
              <p className="mt-1.5 text-xs text-slate-600">{cfg.notes}</p>

              <div className="mt-4 grid grid-cols-2 gap-3">
                <div>
                  <label className="mb-1 block text-xs font-medium text-slate-700">Delay Before Load (sec)</label>
                  <input
                    type="number"
                    min="5"
                    max="120"
                    value={cfg.delaySeconds}
                    onChange={(e) =>
                      updateSettings((p) => ({
                        ...p,
                        [key]: { ...p[key], delaySeconds: Math.max(5, Number(e.target.value) || 12) },
                      }))
                    }
                    className="w-full min-h-[40px] rounded-xl border border-slate-300 px-3 py-1.5 font-mono text-xs tabular-nums"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-medium text-slate-700">Session Frequency Cap</label>
                  <input
                    type="number"
                    min="1"
                    max="5"
                    value={cfg.frequencyCapPerSession}
                    onChange={(e) =>
                      updateSettings((p) => ({
                        ...p,
                        [key]: { ...p[key], frequencyCapPerSession: Math.max(1, Number(e.target.value) || 1) },
                      }))
                    }
                    className="w-full min-h-[40px] rounded-xl border border-slate-300 px-3 py-1.5 font-mono text-xs tabular-nums"
                  />
                </div>
              </div>

              <div className="mt-3 flex items-center gap-5">
                <label className="inline-flex items-center gap-2 text-xs text-slate-700">
                  <input
                    type="checkbox"
                    checked={cfg.desktopEnabled}
                    onChange={(e) =>
                      updateSettings((p) => ({
                        ...p,
                        [key]: { ...p[key], desktopEnabled: e.target.checked },
                      }))
                    }
                    className="h-4 w-4 accent-blue-600"
                  />
                  Desktop
                </label>
                <label className="inline-flex items-center gap-2 text-xs text-slate-700">
                  <input
                    type="checkbox"
                    checked={cfg.mobileEnabled}
                    onChange={(e) =>
                      updateSettings((p) => ({
                        ...p,
                        [key]: { ...p[key], mobileEnabled: e.target.checked },
                      }))
                    }
                    className="h-4 w-4 accent-blue-600"
                  />
                  Mobile
                </label>
              </div>

              <div className="mt-3">
                <label className="mb-1 block text-xs font-medium text-slate-700">
                  Official {label} Script URL
                </label>
                <input
                  type="text"
                  value={cfg.scriptUrl}
                  onChange={(e) =>
                    updateSettings((p) => ({
                      ...p,
                      [key]: { ...p[key], scriptUrl: e.target.value },
                    }))
                  }
                  placeholder="Paste official https://... invoke script URL from Adsterra"
                  className="w-full min-h-[40px] rounded-xl border border-slate-300 px-3 py-1.5 font-mono text-xs"
                />
              </div>
            </div>
          );
        })}
      </section>

      {/* Google Search Console, GA4 & JSON Import */}
      <section className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-2">
        <div className="rounded-2xl border border-slate-200 bg-white p-6 space-y-4">
          <h3 className="text-base font-bold text-slate-900">SEO & Analytics Compatibility</h3>
          <div>
            <label className="mb-1 block text-xs font-semibold text-slate-700">
              Google Search Console Verification Token
            </label>
            <input
              type="text"
              value={settings.googleSearchConsoleToken}
              onChange={(e) =>
                updateSettings((p) => ({ ...p, googleSearchConsoleToken: e.target.value }))
              }
              placeholder="Paste content token from Google Search Console HTML tag method"
              className="w-full min-h-[42px] rounded-xl border border-slate-300 px-3 py-2 font-mono text-xs"
            />
          </div>
          <div>
            <label className="mb-1 block text-xs font-semibold text-slate-700">
              Google Analytics (GA4) Measurement ID
            </label>
            <input
              type="text"
              value={settings.googleAnalyticsId}
              onChange={(e) =>
                updateSettings((p) => ({ ...p, googleAnalyticsId: e.target.value }))
              }
              placeholder="e.g. G-XXXXXXXXXX (replace before production launch)"
              className="w-full min-h-[42px] rounded-xl border border-slate-300 px-3 py-2 font-mono text-xs"
            />
          </div>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-6 space-y-3">
          <h3 className="text-base font-bold text-slate-900">Import Saved JSON Configuration</h3>
          <textarea
            rows={4}
            value={importText}
            onChange={(e) => setImportText(e.target.value)}
            placeholder="Paste previously exported RozKeTools Adsterra JSON here..."
            className="w-full rounded-xl border border-slate-300 p-3 font-mono text-xs focus:border-blue-600 focus:outline-none"
          />
          {importFeedback && (
            <p className={`text-xs font-medium ${importFeedback.ok ? 'text-emerald-700' : 'text-red-600'}`}>
              {importFeedback.msg}
            </p>
          )}
          <button
            type="button"
            onClick={handleImport}
            disabled={!importText.trim()}
            className="inline-flex min-h-[40px] items-center gap-2 rounded-xl bg-slate-900 px-4 py-2 text-xs font-semibold text-white hover:bg-slate-800 disabled:opacity-40"
          >
            <Upload className="h-3.5 w-3.5" />
            Import Configuration
          </button>
        </div>
      </section>

      {/* Deployment & Policy Guidelines */}
      <section className="mt-8 rounded-2xl border border-blue-100 bg-blue-50/50 p-6">
        <div className="flex items-start gap-3">
          <ShieldAlert className="mt-0.5 h-5 w-5 text-blue-700 shrink-0" />
          <div className="space-y-2 text-sm text-slate-700">
            <h3 className="font-bold text-slate-900">
              Deployment & Adsterra Policy Checklist (No Guaranteed Earnings)
            </h3>
            <ol className="list-decimal space-y-1.5 pl-5 text-xs leading-relaxed sm:text-sm">
              <li>
                Update <code>public/sitemap.xml</code> and <code>public/robots.txt</code> with your live custom domain, then submit the sitemap in Google Search Console.
              </li>
              <li>
                Add your domain inside your verified Adsterra Publisher Account and generate official Banner, Native Banner, and optional Social Bar codes.
              </li>
              <li>
                Paste your official scripts into each desired slot above (or directly into <code>src/config/adsterraConfig.ts</code> before running <code>npm run build</code>), then toggle <strong>Empty Slot Preview Frames</strong> to <em>Hidden</em> for clean production visitors.
              </li>
              <li>
                Revenue depends on genuine organic traffic, visitor geography, advertiser demand, viewability, and session depth. Test conservative vs. balanced density carefully and never place ads overlapping tool controls or download buttons.
              </li>
            </ol>
          </div>
        </div>
      </section>
    </div>
  );
}
