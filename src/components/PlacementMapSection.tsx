import { useState } from 'react';
import { LayoutGrid, Monitor, Power, SlidersHorizontal, Smartphone } from 'lucide-react';
import { PLACEMENT_GROUP_LABELS, PLACEMENT_KEYS } from '../config/ads.js';
import { PlacementId, useAdMaster } from '../context/AdMasterContext';

interface PlacementMapSectionProps {
  onEditPlacement: (slotId: PlacementId) => void;
}

const GROUP_ORDER = [
  'homepage',
  'tool_page',
  'blog_page',
  'desktop_sidebar',
  'mobile',
  'top_zones',
] as const;

export function PlacementMapSection({ onEditPlacement }: PlacementMapSectionProps) {
  const { config, updatePlacement } = useAdMaster();
  const [activeGroup, setActiveGroup] = useState<(typeof GROUP_ORDER)[number]>('homepage');

  const slots = (PLACEMENT_KEYS as PlacementId[]).filter(
    (id) => config.placements[id].pageGroup === activeGroup
  );

  const activeCountInGroup = slots.filter((id) => config.placements[id].enabled).length;

  return (
    <section id="placement-map" className="scroll-mt-20 py-14">
      <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
        <div>
          <p className="font-mono text-xs font-semibold text-blue-400">
            Visual Architecture · {PLACEMENT_KEYS.length} Unique Placement IDs
          </p>
          <h2 className="mt-1 text-2xl font-extrabold text-white sm:text-3xl">
            Advanced Website Ad Placement Map
          </h2>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate-400">
            Every placement across Homepage, Individual Tool Pages, Blog Articles, Desktop Sidebars, Mobile viewports, and Top Zones has a unique ID, zero-overlap spacing, and live toggle controls.
          </p>
        </div>

        <div className="text-xs text-slate-400">
          Active in view:{' '}
          <strong className="font-mono text-blue-400 tabular-nums">
            {activeCountInGroup} / {slots.length}
          </strong>
        </div>
      </div>

      {/* Group Selector Tabs */}
      <div className="mt-6 flex flex-wrap gap-1.5 rounded-xl border border-white/10 bg-[#0C101B] p-1.5">
        {GROUP_ORDER.map((group) => (
          <button
            key={group}
            type="button"
            onClick={() => setActiveGroup(group)}
            className={`min-h-[38px] rounded-lg px-3.5 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap ${
              activeGroup === group
                ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white'
                : 'text-slate-400 hover:bg-white/5 hover:text-white'
            }`}
          >
            {PLACEMENT_GROUP_LABELS[group]}
          </button>
        ))}
      </div>

      {/* Visual Blueprint + Interactive Slot Matrix */}
      <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Left: Visual Page Wireframe */}
        <div className="glass-card rounded-2xl p-5 lg:col-span-5">
          <div className="mb-4 flex items-center justify-between border-b border-white/10 pb-3 text-xs">
            <span className="inline-flex items-center gap-2 font-semibold text-white">
              <LayoutGrid className="h-4 w-4 text-blue-400" />
              {PLACEMENT_GROUP_LABELS[activeGroup]} Blueprint
            </span>
            <span className="font-mono text-[11px] text-slate-500">Zero Overlap</span>
          </div>

          <div className="space-y-2.5">
            {slots.map((id, index) => {
              const slot = config.placements[id];
              return (
                <div
                  key={id}
                  className={`flex items-center justify-between gap-3 rounded-xl border px-3.5 py-2.5 transition-colors ${
                    slot.enabled
                      ? 'border-blue-500/35 bg-blue-500/10'
                      : 'border-white/5 bg-[#080B12] opacity-65'
                  }`}
                >
                  <div className="min-w-0">
                    <p className="truncate text-xs font-semibold text-white">
                      {String(index + 1).padStart(2, '0')}. {slot.label}
                    </p>
                    <p className="truncate font-mono text-[10px] text-blue-300">{slot.id}</p>
                  </div>
                  <span className="shrink-0 font-mono text-[10px] text-slate-300 tabular-nums">
                    {slot.dimensions}
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right: Detailed Interactive Slot Control Table */}
        <div className="glass-card overflow-hidden rounded-2xl lg:col-span-7">
          <div className="border-b border-white/10 px-5 py-3.5 text-xs font-semibold text-slate-300">
            Slot Configuration & Device Targeting Matrix
          </div>
          <div className="divide-y divide-white/5">
            {slots.map((id) => {
              const slot = config.placements[id];
              return (
                <div
                  key={id}
                  className="flex flex-col justify-between gap-3 px-5 py-3.5 sm:flex-row sm:items-center"
                >
                  <div className="min-w-0">
                    <p className="text-sm font-semibold text-white">{slot.label}</p>
                    <div className="mt-0.5 flex flex-wrap items-center gap-2 text-[11px] text-slate-400">
                      <span className="font-mono text-blue-400">{slot.id}</span>
                      <span aria-hidden="true">·</span>
                      <span className="font-mono text-purple-300">{slot.dimensions}</span>
                      <span aria-hidden="true">·</span>
                      <span className="inline-flex items-center gap-1">
                        <Monitor className="h-3 w-3 text-blue-400" />
                        {slot.desktopEnabled ? 'Desktop' : 'No Desktop'}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span className="inline-flex items-center gap-1">
                        <Smartphone className="h-3 w-3 text-purple-400" />
                        {slot.mobileEnabled ? 'Mobile' : 'No Mobile'}
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={() => updatePlacement(id, { enabled: !slot.enabled })}
                      className={`inline-flex min-h-[34px] items-center gap-1 rounded-lg border px-2.5 py-1 text-xs font-semibold transition-colors ${
                        slot.enabled
                          ? 'border-emerald-500/30 bg-emerald-500/10 text-emerald-300'
                          : 'border-slate-700 bg-slate-800 text-slate-400'
                      }`}
                    >
                      <Power className="h-3 w-3" />
                      {slot.enabled ? 'Active' : 'Disabled'}
                    </button>
                    <button
                      type="button"
                      onClick={() => onEditPlacement(id)}
                      className="inline-flex min-h-[34px] items-center gap-1 rounded-lg border border-blue-500/30 bg-blue-500/15 px-2.5 py-1 text-xs font-semibold text-blue-300 hover:bg-blue-500/25"
                    >
                      <SlidersHorizontal className="h-3 w-3" />
                      Code
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
