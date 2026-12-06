import React, { useEffect, useState } from 'react';
import {
  Check,
  Code2,
  Copy,
  Download,
  ExternalLink,
  RotateCcw,
  ShieldCheck,
  Upload,
} from 'lucide-react';
import {
  FORMAT_KEYS,
  PLACEMENT_GROUP_LABELS,
  PLACEMENT_KEYS,
} from '../config/ads.js';
import { useAdMaster } from '../context/AdMasterContext';
import { hasRealAdCode } from '../utils/adScriptLoader';

/**
 * Centralized Ad Manager Component (src/components/AdManager.jsx)
 *
 * Single-point dashboard for managing AD_MASTER_CODES:
 * - All 16 Adsterra Formats
 * - All 39 Unique Page/Device Placement Slots
 * - Smartlink URLs & Offer Cards
 * - Popunder & Social Bar Policy Settings
 * - Copy/Export `src/config/ads.js` & Import JSON
 * @param {{
 *   initialTab?: string,
 *   initialSlot?: string,
 *   initialFormat?: string,
 * }} props
 */
export function AdManager({
  initialTab = 'formats',
  initialSlot = '',
  initialFormat = '',
}) {
  const {
    config,
    updateConfig,
    updateFormat,
    updatePlacement,
    resetAll,
    importJson,
    exportJsFileContent,
  } = useAdMaster();

  const [activeTab, setActiveTab] = useState(initialTab);
  const [selectedFormatKey, setSelectedFormatKey] = useState(
    initialFormat && config.formats[initialFormat] ? initialFormat : 'leaderboard_728x90'
  );
  const [selectedGroup, setSelectedGroup] = useState('homepage');
  const [selectedSlotId, setSelectedSlotId] = useState(
    initialSlot && config.placements[initialSlot] ? initialSlot : 'rzk_home_below_nav'
  );
  const [copiedJs, setCopiedJs] = useState(false);
  const [showImport, setShowImport] = useState(false);
  const [importText, setImportText] = useState('');
  const [importMsg, setImportMsg] = useState(null);

  useEffect(() => {
    if (initialSlot && config.placements[initialSlot]) {
      setActiveTab('placements');
      setSelectedGroup(config.placements[initialSlot].pageGroup);
      setSelectedSlotId(initialSlot);
    } else if (initialFormat && config.formats[initialFormat]) {
      setActiveTab('formats');
      setSelectedFormatKey(initialFormat);
    } else if (initialTab) {
      setActiveTab(initialTab);
    }
  }, [initialTab, initialSlot, initialFormat, config.placements, config.formats]);

  const activeFormat = config.formats[selectedFormatKey];
  const activePlacement = config.placements[selectedSlotId];

  const groupSlots = PLACEMENT_KEYS.filter(
    (id) => config.placements[id].pageGroup === selectedGroup
  );

  const handleCopyJs = async () => {
    try {
      await navigator.clipboard.writeText(exportJsFileContent());
      setCopiedJs(true);
      setTimeout(() => setCopiedJs(false), 1800);
    } catch {
      // ignore clipboard errors
    }
  };

  const handleDownloadJson = () => {
    const blob = new Blob([JSON.stringify(config, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'AD_MASTER_CODES.json';
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleImport = () => {
    const res = importJson(importText);
    setImportMsg({
      ok: res.ok,
      text: res.ok ? 'AD_MASTER_CODES imported and mapped live across all pages.' : res.error,
    });
    if (res.ok) setImportText('');
  };

  const totalSlots = PLACEMENT_KEYS.length;
  const activeSlots = PLACEMENT_KEYS.filter((id) => config.placements[id].enabled).length;

  return (
    <section id="ad-manager" className="scroll-mt-20 py-14">
      {/* Header Row */}
      <div className="flex flex-col justify-between gap-4 border-b border-white/10 pb-6 lg:flex-row lg:items-end">
        <div>
          <p className="font-mono text-xs font-semibold text-purple-400">
            src/config/ads.js · AD_MASTER_CODES
          </p>
          <h2 className="mt-1 text-2xl font-extrabold text-white sm:text-3xl">
            Centralized Ad Master Control
          </h2>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate-400">
            Paste official Adsterra codes once into <code className="font-mono text-blue-300">AD_MASTER_CODES</code>. Every mapped placement across Homepage, Tool Pages, Blog Articles, Desktop Sidebars, and Mobile views updates automatically with duplicate-script prevention.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={handleCopyJs}
            className="inline-flex min-h-[42px] items-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-purple-600 px-4 py-2 text-xs font-semibold text-white hover:from-blue-500 hover:to-purple-500 whitespace-nowrap"
          >
            {copiedJs ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
            {copiedJs ? 'Copied ads.js Config' : 'Copy AD_MASTER_CODES JS'}
          </button>
          <button
            type="button"
            onClick={handleDownloadJson}
            className="inline-flex min-h-[42px] items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-3.5 py-2 text-xs font-semibold text-slate-200 hover:bg-white/10 whitespace-nowrap"
          >
            <Download className="h-4 w-4" />
            Export JSON
          </button>
          <button
            type="button"
            onClick={() => setShowImport((v) => !v)}
            className="inline-flex min-h-[42px] items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-3.5 py-2 text-xs font-semibold text-slate-200 hover:bg-white/10 whitespace-nowrap"
          >
            <Upload className="h-4 w-4" />
            Import
          </button>
          <button
            type="button"
            onClick={resetAll}
            className="inline-flex min-h-[42px] items-center gap-1.5 rounded-xl border border-white/10 px-3 py-2 text-xs font-medium text-slate-400 hover:bg-white/5 hover:text-white whitespace-nowrap"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            Reset
          </button>
        </div>
      </div>

      {/* Global Master Toggles */}
      <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className="glass-panel rounded-xl p-4">
          <p className="text-xs text-slate-400">Global Ad Delivery</p>
          <div className="mt-2 flex items-center justify-between">
            <span className="text-base font-bold text-white">
              {config.globalEnabled ? 'Active' : 'Paused'}
            </span>
            <button
              type="button"
              onClick={() => updateConfig((p) => ({ ...p, globalEnabled: !p.globalEnabled }))}
              className={`rounded-lg border px-3 py-1 text-xs font-semibold ${
                config.globalEnabled
                  ? 'border-emerald-500/30 bg-emerald-500/15 text-emerald-300'
                  : 'border-slate-700 bg-slate-800 text-slate-400'
              }`}
            >
              {config.globalEnabled ? 'Disable All' : 'Enable All'}
            </button>
          </div>
        </div>

        <div className="glass-panel rounded-xl p-4">
          <p className="text-xs text-slate-400">Empty-Slot Fallback Frames</p>
          <div className="mt-2 flex items-center justify-between">
            <span className="text-base font-bold text-white">
              {config.showEmptyFallback ? 'Visible' : 'Hidden'}
            </span>
            <button
              type="button"
              onClick={() =>
                updateConfig((p) => ({ ...p, showEmptyFallback: !p.showEmptyFallback }))
              }
              className={`rounded-lg border px-3 py-1 text-xs font-semibold ${
                config.showEmptyFallback
                  ? 'border-blue-500/30 bg-blue-500/15 text-blue-300'
                  : 'border-slate-700 bg-slate-800 text-slate-400'
              }`}
            >
              {config.showEmptyFallback ? 'Hide Empty' : 'Show Frames'}
            </button>
          </div>
        </div>

        <div className="glass-panel rounded-xl p-4">
          <p className="text-xs text-slate-400">Active Placement Slots</p>
          <p className="mt-2 font-mono text-2xl font-bold text-blue-400 tabular-nums">
            {activeSlots} / {totalSlots}
          </p>
        </div>

        <div className="glass-panel rounded-xl p-4">
          <p className="text-xs text-slate-400">Supported Format Library</p>
          <p className="mt-2 font-mono text-2xl font-bold text-purple-400 tabular-nums">
            {FORMAT_KEYS.length} Formats
          </p>
        </div>
      </div>

      {/* Optional JSON Import Box */}
      {showImport && (
        <div className="mt-4 rounded-2xl border border-white/10 bg-[#0D111C] p-5">
          <label className="mb-2 block text-xs font-semibold text-slate-300">
            Paste previously exported AD_MASTER_CODES JSON
          </label>
          <textarea
            rows={4}
            value={importText}
            onChange={(e) => setImportText(e.target.value)}
            className="w-full rounded-xl border border-white/10 bg-[#07090F] p-3 font-mono text-xs text-slate-200 focus:border-blue-500 focus:outline-none"
          />
          {importMsg && (
            <p className={`mt-2 text-xs font-medium ${importMsg.ok ? 'text-emerald-400' : 'text-red-400'}`}>
              {importMsg.text}
            </p>
          )}
          <div className="mt-3 flex gap-2">
            <button
              type="button"
              onClick={handleImport}
              disabled={!importText.trim()}
              className="rounded-lg bg-blue-600 px-4 py-2 text-xs font-semibold text-white hover:bg-blue-500 disabled:opacity-40"
            >
              Apply JSON
            </button>
            <button
              type="button"
              onClick={() => setShowImport(false)}
              className="rounded-lg border border-white/10 px-4 py-2 text-xs text-slate-400"
            >
              Cancel
            </button>
          </div>
        </div>
      )}

      {/* Navigation Tabs inside Ad Manager */}
      <div className="mt-6 flex flex-wrap gap-1.5 rounded-xl border border-white/10 bg-[#0C101B] p-1.5">
        {[
          { id: 'formats', label: '16 Ad Formats' },
          { id: 'placements', label: `Page Placements (${totalSlots})` },
          { id: 'smartlinks', label: 'Smartlink System' },
          { id: 'popunder', label: 'Popunder Policy' },
          { id: 'socialbar', label: 'Social Bar' },
        ].map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => setActiveTab(tab.id)}
            className={`min-h-[38px] rounded-lg px-4 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap ${
              activeTab === tab.id
                ? 'bg-blue-600 text-white shadow-xs'
                : 'text-slate-400 hover:bg-white/5 hover:text-slate-100'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* TAB 1: 16 AD FORMATS */}
      {activeTab === 'formats' && (
        <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="glass-card max-h-[540px] overflow-y-auto rounded-2xl lg:col-span-5">
            <div className="sticky top-0 border-b border-white/10 bg-[#101524] px-4 py-3 text-xs font-semibold text-slate-300">
              Select Format to Paste Default Adsterra Code
            </div>
            <div className="divide-y divide-white/5">
              {FORMAT_KEYS.map((key) => {
                const fmt = config.formats[key];
                const isSelected = key === selectedFormatKey;
                const liveCode = hasRealAdCode(fmt.code);
                return (
                  <button
                    key={key}
                    type="button"
                    onClick={() => setSelectedFormatKey(key)}
                    className={`flex w-full items-center justify-between gap-3 px-4 py-3 text-left transition-colors ${
                      isSelected ? 'bg-blue-500/15' : 'hover:bg-white/[0.03]'
                    }`}
                  >
                    <div className="min-w-0">
                      <p className="truncate text-sm font-semibold text-white">{fmt.name}</p>
                      <p className="truncate font-mono text-[11px] text-slate-400">
                        {fmt.id} · {fmt.dimensions}
                      </p>
                    </div>
                    <div className="flex flex-col items-end shrink-0 text-[11px]">
                      <span className={fmt.enabled ? 'font-semibold text-emerald-400' : 'text-slate-500'}>
                        {fmt.enabled ? 'Active' : 'Off'}
                      </span>
                      <span className="font-mono text-[10px] text-slate-500">
                        {liveCode ? 'Tag Set' : 'Empty'}
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="glass-card rounded-2xl p-6 lg:col-span-7">
            <div className="flex flex-wrap items-start justify-between gap-3 border-b border-white/10 pb-4">
              <div>
                <p className="font-mono text-xs text-blue-400">
                  AD_MASTER_CODES.formats.{activeFormat.key} · {activeFormat.id}
                </p>
                <h3 className="mt-1 text-xl font-bold text-white">{activeFormat.name}</h3>
                <p className="mt-0.5 font-mono text-xs text-purple-300">{activeFormat.dimensions}</p>
              </div>
              <label className="inline-flex cursor-pointer items-center gap-2 rounded-xl border border-white/10 bg-[#07090F] px-3.5 py-2 text-xs font-semibold text-slate-200">
                <input
                  type="checkbox"
                  checked={activeFormat.enabled}
                  onChange={(e) => updateFormat(selectedFormatKey, { enabled: e.target.checked })}
                  className="h-4 w-4 accent-blue-500"
                />
                Format Enabled
              </label>
            </div>

            <div className="mt-4 flex flex-wrap gap-5 text-xs text-slate-300">
              <label className="inline-flex cursor-pointer items-center gap-2">
                <input
                  type="checkbox"
                  checked={activeFormat.desktopEnabled}
                  onChange={(e) =>
                    updateFormat(selectedFormatKey, { desktopEnabled: e.target.checked })
                  }
                  className="h-4 w-4 accent-blue-500"
                />
                Desktop Visible
              </label>
              <label className="inline-flex cursor-pointer items-center gap-2">
                <input
                  type="checkbox"
                  checked={activeFormat.mobileEnabled}
                  onChange={(e) =>
                    updateFormat(selectedFormatKey, { mobileEnabled: e.target.checked })
                  }
                  className="h-4 w-4 accent-purple-500"
                />
                Mobile Visible
              </label>
            </div>

            <div className="mt-5">
              <label className="mb-1.5 block text-xs font-semibold text-slate-300">
                Official Adsterra Invocation Code (Automatically inherited by mapped placements)
              </label>
              <textarea
                rows={5}
                value={activeFormat.code}
                onChange={(e) => updateFormat(selectedFormatKey, { code: e.target.value })}
                className="w-full rounded-xl border border-white/10 bg-[#07090F] p-3.5 font-mono text-xs text-blue-200 focus:border-blue-500 focus:outline-none"
              />
            </div>

            <div className="mt-4 rounded-xl border border-blue-500/20 bg-blue-500/5 p-4 text-xs leading-relaxed text-slate-300">
              <p className="flex items-center gap-1.5 font-semibold text-blue-300">
                <Code2 className="h-4 w-4" />
                Replacement Guidance
              </p>
              <p className="mt-1">{activeFormat.instructions}</p>
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: ALL 39 PLACEMENTS BY PAGE GROUP */}
      {activeTab === 'placements' && (
        <div className="mt-6 space-y-5">
          <div className="flex flex-wrap gap-2">
            {Object.entries(PLACEMENT_GROUP_LABELS).map(([groupKey, groupLabel]) => (
              <button
                key={groupKey}
                type="button"
                onClick={() => {
                  setSelectedGroup(groupKey);
                  const first = PLACEMENT_KEYS.find(
                    (id) => config.placements[id].pageGroup === groupKey
                  );
                  if (first) setSelectedSlotId(first);
                }}
                className={`rounded-lg border px-3 py-1.5 text-xs font-semibold transition-colors ${
                  selectedGroup === groupKey
                    ? 'border-blue-500 bg-blue-500/20 text-blue-200'
                    : 'border-white/10 bg-[#0D111C] text-slate-400 hover:text-white'
                }`}
              >
                {groupLabel}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
            <div className="glass-card max-h-[480px] overflow-y-auto rounded-2xl lg:col-span-5">
              <div className="divide-y divide-white/5">
                {groupSlots.map((id) => {
                  const slot = config.placements[id];
                  const selected = id === selectedSlotId;
                  return (
                    <button
                      key={id}
                      type="button"
                      onClick={() => setSelectedSlotId(id)}
                      className={`flex w-full items-center justify-between gap-3 px-4 py-3 text-left ${
                        selected ? 'bg-blue-500/15' : 'hover:bg-white/[0.03]'
                      }`}
                    >
                      <div className="min-w-0">
                        <p className="truncate text-sm font-semibold text-white">{slot.label}</p>
                        <p className="truncate font-mono text-[11px] text-slate-400">
                          {slot.id} · {slot.dimensions}
                        </p>
                      </div>
                      <span
                        className={`shrink-0 text-xs font-semibold ${
                          slot.enabled ? 'text-emerald-400' : 'text-slate-500'
                        }`}
                      >
                        {slot.enabled ? 'On' : 'Off'}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {activePlacement && (
              <div className="glass-card rounded-2xl p-6 lg:col-span-7">
                <div className="flex flex-wrap items-start justify-between gap-3 border-b border-white/10 pb-4">
                  <div>
                    <p className="font-mono text-xs text-purple-400">{activePlacement.id}</p>
                    <h3 className="mt-1 text-lg font-bold text-white">{activePlacement.label}</h3>
                    <p className="mt-0.5 text-xs text-slate-400">
                      {activePlacement.location} · Default Format:{' '}
                      <span className="font-mono text-blue-300">{activePlacement.format}</span>
                    </p>
                  </div>
                  <label className="inline-flex cursor-pointer items-center gap-2 rounded-xl border border-white/10 bg-[#07090F] px-3.5 py-2 text-xs font-semibold text-slate-200">
                    <input
                      type="checkbox"
                      checked={activePlacement.enabled}
                      onChange={(e) =>
                        updatePlacement(activePlacement.id, { enabled: e.target.checked })
                      }
                      className="h-4 w-4 accent-blue-500"
                    />
                    Slot Active
                  </label>
                </div>

                <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label className="mb-1 block text-xs font-semibold text-slate-300">
                      Assigned Format
                    </label>
                    <select
                      value={activePlacement.format}
                      onChange={(e) =>
                        updatePlacement(activePlacement.id, { format: e.target.value })
                      }
                      className="w-full min-h-[42px] rounded-xl border border-white/10 bg-[#07090F] px-3 py-2 text-xs text-slate-200"
                    >
                      {FORMAT_KEYS.map((k) => (
                        <option key={k} value={k}>
                          {config.formats[k].name} ({config.formats[k].dimensions})
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="flex items-center gap-5 pt-5 text-xs text-slate-300">
                    <label className="inline-flex cursor-pointer items-center gap-2">
                      <input
                        type="checkbox"
                        checked={activePlacement.desktopEnabled}
                        onChange={(e) =>
                          updatePlacement(activePlacement.id, { desktopEnabled: e.target.checked })
                        }
                        className="h-4 w-4 accent-blue-500"
                      />
                      Desktop
                    </label>
                    <label className="inline-flex cursor-pointer items-center gap-2">
                      <input
                        type="checkbox"
                        checked={activePlacement.mobileEnabled}
                        onChange={(e) =>
                          updatePlacement(activePlacement.id, { mobileEnabled: e.target.checked })
                        }
                        className="h-4 w-4 accent-purple-500"
                      />
                      Mobile
                    </label>
                  </div>
                </div>

                <div className="mt-4">
                  <label className="mb-1.5 block text-xs font-semibold text-slate-300">
                    Optional Slot-Specific Code Override (Leave blank to automatically inherit{' '}
                    <code className="font-mono text-blue-300">{activePlacement.format}</code> code)
                  </label>
                  <textarea
                    rows={4}
                    value={activePlacement.code}
                    onChange={(e) =>
                      updatePlacement(activePlacement.id, { code: e.target.value })
                    }
                    placeholder="Leave empty to inherit default format script, or paste a unique zone tag for A/B testing..."
                    className="w-full rounded-xl border border-white/10 bg-[#07090F] p-3 font-mono text-xs text-blue-200 placeholder:text-slate-600 focus:border-blue-500 focus:outline-none"
                  />
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* TAB 3: SMARTLINK SYSTEM */}
      {activeTab === 'smartlinks' && (
        <div className="mt-6 glass-card rounded-2xl p-6 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-4">
            <div>
              <h3 className="text-lg font-bold text-white">Centralized Smartlink Destinations</h3>
              <p className="text-xs text-slate-400">
                Paste official Adsterra Direct Link URLs once. Every Smartlink button and offer card updates immediately.
              </p>
            </div>
            <label className="inline-flex cursor-pointer items-center gap-2 text-xs font-semibold text-slate-200">
              <input
                type="checkbox"
                checked={config.smartlinks.enabled}
                onChange={(e) =>
                  updateConfig((p) => ({
                    ...p,
                    smartlinks: { ...p.smartlinks, enabled: e.target.checked },
                  }))
                }
                className="h-4 w-4 accent-blue-500"
              />
              Smartlinks Enabled
            </label>
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
            {[
              { key: 'mainOffer', title: 'Main Button (Open Premium Offer)' },
              { key: 'secondaryCta', title: 'Secondary Button (Smartlink CTA)' },
              { key: 'contentRecommendation', title: 'Content Recommendation CTA' },
            ].map((item) => {
              const target = config.smartlinks[item.key];
              return (
                <div key={item.key} className="rounded-xl border border-white/10 bg-[#080B12] p-4">
                  <p className="text-xs font-semibold text-white">{item.title}</p>
                  <input
                    type="url"
                    value={target.destinationUrl}
                    onChange={(e) =>
                      updateConfig((p) => ({
                        ...p,
                        smartlinks: {
                          ...p.smartlinks,
                          [item.key]: { ...p.smartlinks[item.key], destinationUrl: e.target.value },
                        },
                      }))
                    }
                    placeholder="https://... official Adsterra Smartlink"
                    className="mt-2 w-full min-h-[40px] rounded-lg border border-white/10 bg-[#0D111C] px-3 py-1.5 font-mono text-xs text-slate-100 placeholder:text-slate-600 focus:border-blue-500 focus:outline-none"
                  />
                </div>
              );
            })}
          </div>

          <div>
            <p className="mb-2.5 text-xs font-semibold text-slate-300">
              Sponsored Offer Cards (Editable Titles & URLs)
            </p>
            <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
              {config.smartlinks.offerCards.map((card, idx) => (
                <div key={card.id} className="space-y-2.5 rounded-xl border border-white/10 bg-[#080B12] p-4">
                  <div className="flex items-center justify-between text-[11px]">
                    <span className="font-mono text-purple-400">{card.id}</span>
                    <ExternalLink className="h-3.5 w-3.5 text-slate-500" />
                  </div>
                  <input
                    type="text"
                    value={card.title}
                    onChange={(e) => {
                      const next = [...config.smartlinks.offerCards];
                      next[idx] = { ...next[idx], title: e.target.value };
                      updateConfig((p) => ({
                        ...p,
                        smartlinks: { ...p.smartlinks, offerCards: next },
                      }));
                    }}
                    className="w-full rounded-lg border border-white/10 bg-[#0D111C] px-3 py-1.5 text-xs font-semibold text-white"
                  />
                  <input
                    type="url"
                    value={card.destinationUrl}
                    onChange={(e) => {
                      const next = [...config.smartlinks.offerCards];
                      next[idx] = { ...next[idx], destinationUrl: e.target.value };
                      updateConfig((p) => ({
                        ...p,
                        smartlinks: { ...p.smartlinks, offerCards: next },
                      }));
                    }}
                    placeholder="https://... official Smartlink URL"
                    className="w-full rounded-lg border border-white/10 bg-[#0D111C] px-3 py-1.5 font-mono text-xs text-slate-200 placeholder:text-slate-600"
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* TAB 4: POPUNDER POLICY */}
      {activeTab === 'popunder' && (
        <div className="mt-6 glass-card rounded-2xl p-6 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-4">
            <div>
              <h3 className="text-lg font-bold text-white">Popunder Policy-Compliant Configuration</h3>
              <p className="text-xs text-slate-400">{config.popunder.notes}</p>
            </div>
            <label className="inline-flex cursor-pointer items-center gap-2 text-xs font-semibold text-slate-200">
              <input
                type="checkbox"
                checked={config.popunder.enabled}
                onChange={(e) =>
                  updateConfig((p) => ({
                    ...p,
                    popunder: { ...p.popunder, enabled: e.target.checked },
                    formats: {
                      ...p.formats,
                      popunder: { ...p.formats.popunder, enabled: e.target.checked },
                    },
                  }))
                }
                className="h-4 w-4 accent-blue-500"
              />
              Enable Popunder
            </label>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1 block text-xs font-semibold text-slate-300">
                Session Frequency Cap
              </label>
              <input
                type="number"
                min="1"
                max="5"
                value={config.popunder.sessionFrequencyCap}
                onChange={(e) =>
                  updateConfig((p) => ({
                    ...p,
                    popunder: {
                      ...p.popunder,
                      sessionFrequencyCap: Math.max(1, Number(e.target.value) || 1),
                    },
                  }))
                }
                className="w-full min-h-[42px] rounded-xl border border-white/10 bg-[#07090F] px-3 py-2 font-mono text-xs text-white"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-semibold text-slate-300">
                Official Popunder Script URL (Optional)
              </label>
              <input
                type="url"
                value={config.popunder.scriptUrl}
                onChange={(e) =>
                  updateConfig((p) => ({
                    ...p,
                    popunder: { ...p.popunder, scriptUrl: e.target.value },
                  }))
                }
                placeholder="https://... official Adsterra script src"
                className="w-full min-h-[42px] rounded-xl border border-white/10 bg-[#07090F] px-3 py-2 font-mono text-xs text-slate-200"
              />
            </div>
          </div>

          <div>
            <label className="mb-1 block text-xs font-semibold text-slate-300">
              Official Popunder Embed Snippet
            </label>
            <textarea
              rows={4}
              value={config.popunder.code}
              onChange={(e) =>
                updateConfig((p) => ({
                  ...p,
                  popunder: { ...p.popunder, code: e.target.value },
                  formats: {
                    ...p.formats,
                    popunder: { ...p.formats.popunder, code: e.target.value },
                  },
                }))
              }
              className="w-full rounded-xl border border-white/10 bg-[#07090F] p-3 font-mono text-xs text-blue-200"
            />
          </div>
        </div>
      )}

      {/* TAB 5: SOCIAL BAR */}
      {activeTab === 'socialbar' && (
        <div className="mt-6 glass-card rounded-2xl p-6 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-4">
            <div>
              <h3 className="text-lg font-bold text-white">Fixed Bottom Social Bar Configuration</h3>
              <p className="text-xs text-slate-400">{config.socialBar.notes}</p>
            </div>
            <label className="inline-flex cursor-pointer items-center gap-2 text-xs font-semibold text-slate-200">
              <input
                type="checkbox"
                checked={config.socialBar.enabled}
                onChange={(e) =>
                  updateConfig((p) => ({
                    ...p,
                    socialBar: { ...p.socialBar, enabled: e.target.checked },
                    formats: {
                      ...p.formats,
                      social_bar: { ...p.formats.social_bar, enabled: e.target.checked },
                    },
                  }))
                }
                className="h-4 w-4 accent-blue-500"
              />
              Enable Social Bar
            </label>
          </div>

          <div className="flex flex-wrap gap-5 text-xs text-slate-300">
            <label className="inline-flex cursor-pointer items-center gap-2">
              <input
                type="checkbox"
                checked={config.socialBar.desktopEnabled}
                onChange={(e) =>
                  updateConfig((p) => ({
                    ...p,
                    socialBar: { ...p.socialBar, desktopEnabled: e.target.checked },
                  }))
                }
                className="h-4 w-4 accent-blue-500"
              />
              Show on Desktop
            </label>
            <label className="inline-flex cursor-pointer items-center gap-2">
              <input
                type="checkbox"
                checked={config.socialBar.mobileEnabled}
                onChange={(e) =>
                  updateConfig((p) => ({
                    ...p,
                    socialBar: { ...p.socialBar, mobileEnabled: e.target.checked },
                  }))
                }
                className="h-4 w-4 accent-purple-500"
              />
              Show on Mobile (Safe Clearance Active)
            </label>
          </div>

          <div>
            <label className="mb-1 block text-xs font-semibold text-slate-300">
              Official Adsterra Social Bar Script Tag
            </label>
            <textarea
              rows={4}
              value={config.socialBar.code}
              onChange={(e) =>
                updateConfig((p) => ({
                  ...p,
                  socialBar: { ...p.socialBar, code: e.target.value },
                  formats: {
                    ...p.formats,
                    social_bar: { ...p.formats.social_bar, code: e.target.value },
                  },
                }))
              }
              className="w-full rounded-xl border border-white/10 bg-[#07090F] p-3 font-mono text-xs text-blue-200"
            />
          </div>
        </div>
      )}

      {/* Quick Deployment Safety Footer */}
      <div className="mt-6 glass-panel rounded-2xl p-5">
        <div className="flex items-start gap-3">
          <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-blue-400" />
          <p className="text-xs leading-relaxed text-slate-300">
            <strong>Production Note:</strong> Running every ad format simultaneously is rarely optimal. Start with balanced high-viewability slots (Top 728×90/320×50, Below Tool Results 300×250, Native In-Content, Sticky Sidebar 160×600, and Social Bar), measure engagement and bounce rate, and copy your exported <code className="font-mono text-blue-300">AD_MASTER_CODES</code> into <code className="font-mono text-purple-300">src/config/ads.js</code> before deploying.
          </p>
        </div>
      </div>
    </section>
  );
}
