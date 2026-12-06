import React, { useEffect, useRef, useState } from 'react';
import {
  AlertTriangle,
  ExternalLink,
  MousePointerClick,
  Power,
  ShieldCheck,
  SlidersHorizontal,
  X,
} from 'lucide-react';
import { useAdMaster } from '../context/AdMasterContext';
import { useRouter } from '../context/RouterContext';
import {
  hasRealAdCode,
  mountAdSnippet,
  triggerUserInitiatedPopunder,
} from '../utils/adScriptLoader';

/**
 * Universal Adsterra AdSlot Component (src/components/AdSlot.jsx)
 *
 * Maps either a specific `slotId` (from AD_MASTER_CODES.placements) or a
 * `formatKey` (from AD_MASTER_CODES.formats) automatically to its configured
 * official Adsterra script, with:
 * - Duplicate-script prevention via adScriptLoader registry
 * - Separate Desktop (>=768px) & Mobile (<768px) visibility enforcement
 * - Safe height reservation (zero CLS) and horizontal overflow guard
 * - Graceful error handling & empty-slot fallback preview
 * @param {{
 *   slotId?: string,
 *   formatKey?: string,
 *   showControls?: boolean,
 *   forceShow?: boolean,
 *   className?: string,
 * }} props
 */
export function AdSlot({
  slotId = '',
  formatKey = '',
  showControls = false,
  forceShow = false,
  className = '',
}) {
  const { config, updatePlacement, updateFormat } = useAdMaster();
  const { navigate } = useRouter();
  const containerRef = useRef(null);
  const mountRef = useRef(null);
  const [inView, setInView] = useState(forceShow);
  const [mountError, setMountError] = useState('');
  const [isDesktop, setIsDesktop] = useState(() =>
    typeof window !== 'undefined' ? window.innerWidth >= 768 : true
  );

  useEffect(() => {
    const onResize = () => setIsDesktop(window.innerWidth >= 768);
    window.addEventListener('resize', onResize, { passive: true });
    return () => window.removeEventListener('resize', onResize);
  }, []);

  // Resolve placement and/or format definition from centralized AD_MASTER_CODES
  const placement = slotId ? config.placements[slotId] : null;
  const resolvedFormatKey = placement ? placement.format : formatKey;
  const formatDef = resolvedFormatKey ? config.formats[resolvedFormatKey] : null;

  const uniqueId = placement ? placement.id : formatDef ? formatDef.id : slotId || 'rzk_unmapped';
  const label = placement ? placement.label : formatDef ? formatDef.name : 'Ad Slot';
  const locationText = placement ? placement.location : formatDef ? formatDef.name : '';
  const dimensions = placement ? placement.dimensions : formatDef ? formatDef.dimensions : 'Responsive';
  const widthSpec = placement ? placement.width : formatDef ? formatDef.width : 'responsive';
  const heightSpec = placement ? placement.height : formatDef ? formatDef.height : 90;

  const enabled = placement
    ? Boolean(placement.enabled && (formatDef ? formatDef.enabled : true))
    : Boolean(formatDef?.enabled);
  const desktopEnabled = placement ? placement.desktopEnabled : Boolean(formatDef?.desktopEnabled);
  const mobileEnabled = placement ? placement.mobileEnabled : Boolean(formatDef?.mobileEnabled);

  // Slot-specific code override takes precedence; otherwise automatically inherits format code!
  const resolvedCode =
    placement && hasRealAdCode(placement.code)
      ? placement.code
      : formatDef?.code || '';
  const hasRealCode = hasRealAdCode(resolvedCode);

  useEffect(() => {
    if (inView || forceShow) return;
    const node = containerRef.current;
    if (!node || typeof IntersectionObserver === 'undefined') {
      setInView(true);
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setInView(true);
          observer.disconnect();
        }
      },
      { rootMargin: '220px 0px' }
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, [inView, forceShow]);

  const deviceAllowed = forceShow ? true : isDesktop ? desktopEnabled : mobileEnabled;

  useEffect(() => {
    if (
      !config.globalEnabled ||
      !enabled ||
      !deviceAllowed ||
      !inView ||
      !hasRealCode ||
      resolvedFormatKey === 'popunder' ||
      resolvedFormatKey === 'smartlink' ||
      !mountRef.current
    ) {
      return;
    }

    try {
      setMountError('');
      const singletonKey =
        resolvedFormatKey === 'social_bar' ? 'rzk_social_bar_singleton' : undefined;
      return mountAdSnippet(mountRef.current, resolvedCode, { singletonKey });
    } catch (err) {
      setMountError(err instanceof Error ? err.message : 'Script mount error');
      return undefined;
    }
  }, [config.globalEnabled, enabled, deviceAllowed, inView, hasRealCode, resolvedCode, resolvedFormatKey]);

  if (!placement && !formatDef) return null;
  if (!config.globalEnabled && !showControls) return null;
  if (!enabled && !showControls) return null;
  if (!deviceAllowed) return null;
  if (!hasRealCode && !config.showEmptyFallback && !showControls) return null;

  const handleToggle = () => {
    if (placement) {
      updatePlacement(placement.id, { enabled: !placement.enabled });
    } else if (formatDef) {
      updateFormat(formatDef.key, { enabled: !formatDef.enabled });
    }
  };

  const fixedWidth = typeof widthSpec === 'number' ? widthSpec : null;

  return (
    <aside
      ref={containerRef}
      id={uniqueId}
      data-ad-slot-id={uniqueId}
      data-ad-format={resolvedFormatKey || ''}
      aria-label={`Advertisement: ${label}`}
      className={`w-full max-w-full ${className}`}
    >
      <div
        className={`mx-auto rounded-2xl border p-3 transition-colors ${
          enabled
            ? 'border-white/10 bg-[#0E1320]/90'
            : 'border-white/5 bg-[#090C15]/60 opacity-65'
        }`}
      >
        <div className="mb-2 flex flex-wrap items-center justify-between gap-2 text-[11px] text-slate-400">
          <div className="flex flex-wrap items-center gap-1.5 min-w-0">
            <span className="font-medium text-slate-300">Advertisement</span>
            <span aria-hidden="true">·</span>
            <span className="font-mono text-blue-400 truncate">{uniqueId}</span>
            {locationText && (
              <>
                <span aria-hidden="true" className="hidden sm:inline">·</span>
                <span className="hidden text-slate-400 sm:inline">{locationText}</span>
              </>
            )}
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <span className="font-mono text-[11px] text-slate-400 tabular-nums">{dimensions}</span>
            {showControls && (
              <button
                type="button"
                onClick={handleToggle}
                className={`inline-flex items-center gap-1 rounded-lg border px-2 py-1 text-[11px] font-semibold transition-colors ${
                  enabled
                    ? 'border-emerald-500/30 bg-emerald-500/10 text-emerald-300'
                    : 'border-slate-700 bg-slate-800 text-slate-400'
                }`}
              >
                <Power className="h-3 w-3" />
                {enabled ? 'Enabled' : 'Disabled'}
              </button>
            )}
          </div>
        </div>

        <div className="flex w-full justify-center overflow-hidden">
          <div
            style={{
              width: fixedWidth ? `min(100%, ${fixedWidth}px)` : '100%',
              minHeight: `${Math.max(50, heightSpec)}px`,
            }}
            className={`relative flex flex-col items-center justify-center rounded-xl border border-dashed px-3 py-2.5 text-center ${
              enabled
                ? 'border-blue-500/30 bg-[#070A12]'
                : 'border-slate-700/60 bg-[#06080E]'
            }`}
          >
            {mountError ? (
              <p className="flex items-center gap-1.5 text-xs text-amber-300">
                <AlertTriangle className="h-4 w-4 shrink-0" />
                Safe fallback active: {mountError}
              </p>
            ) : !enabled ? (
              <p className="text-xs text-slate-500">Slot disabled in AD_MASTER_CODES</p>
            ) : hasRealCode &&
              resolvedFormatKey !== 'popunder' &&
              resolvedFormatKey !== 'smartlink' ? (
              <div ref={mountRef} className="flex w-full items-center justify-center" />
            ) : (
              <div className="flex flex-col items-center gap-1">
                <p className="text-xs font-semibold text-slate-200">
                  {label}{' '}
                  <span className="font-mono text-purple-300">({dimensions})</span>
                </p>
                <p className="text-[11px] text-slate-400">
                  Mapped to{' '}
                  <code className="font-mono text-blue-300">
                    AD_MASTER_CODES.{placement ? `placements.${placement.id}` : `formats.${formatDef?.key}`}
                  </code>
                </p>
                <div className="mt-1 flex flex-wrap items-center justify-center gap-3 text-[11px]">
                  <span className="text-slate-500">
                    Desktop: {desktopEnabled ? 'On' : 'Off'} · Mobile: {mobileEnabled ? 'On' : 'Off'}
                  </span>
                  <button
                    type="button"
                    onClick={() =>
                      navigate(
                        placement
                          ? `/ad-manager?slot=${placement.id}`
                          : `/ad-manager?format=${formatDef?.key}`
                      )
                    }
                    className="inline-flex items-center gap-1 font-semibold text-blue-400 hover:text-blue-300"
                  >
                    <SlidersHorizontal className="h-3 w-3" />
                    Insert Official Code
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </aside>
  );
}

/**
 * Top Advertisement Zones Rail (5 configurable top positions with unique IDs):
 * - rzk_top_leaderboard_728x90 (Desktop 728x90)
 * - rzk_top_mobile_320x50 (Mobile 320x50)
 * - rzk_top_large_970x90 (Wide Desktop 970x90)
 * - rzk_top_native (Native Banner)
 * - rzk_top_responsive (Responsive Display Banner)
 */
export function TopAdvertisementZones() {
  const { config } = useAdMaster();
  if (!config.globalEnabled) return null;

  const topIds = [
    'rzk_top_leaderboard_728x90',
    'rzk_top_mobile_320x50',
    'rzk_top_large_970x90',
    'rzk_top_native',
    'rzk_top_responsive',
  ];

  const anyEnabled = topIds.some((id) => config.placements[id]?.enabled);
  if (!anyEnabled) return null;

  return (
    <div className="border-b border-white/5 bg-[#080B14]">
      <div className="mx-auto max-w-7xl space-y-2.5 px-4 py-3 sm:px-6 lg:px-8">
        {topIds.map((id) => (
          <AdSlot key={id} slotId={id} />
        ))}
      </div>
    </div>
  );
}

/**
 * Transparent, User-Initiated Smartlink CTA Button
 * @param {{
 *   target?: 'mainOffer' | 'secondaryCta' | 'contentRecommendation',
 *   variant?: 'primary' | 'secondary' | 'subtle',
 *   labelOverride?: string,
 *   className?: string,
 * }} props
 */
export function SmartlinkButton({
  target = 'mainOffer',
  variant = 'primary',
  labelOverride = '',
  className = '',
}) {
  const { config } = useAdMaster();
  const { navigate } = useRouter();
  const sl = config.smartlinks;
  const item =
    target === 'secondaryCta'
      ? sl.secondaryCta
      : target === 'contentRecommendation'
      ? sl.contentRecommendation
      : sl.mainOffer;

  const label = labelOverride || item.label;
  const rawUrl = (item.destinationUrl || '').trim();
  const valid =
    config.globalEnabled &&
    sl.enabled &&
    (rawUrl.startsWith('https://') || rawUrl.startsWith('http://'));

  const styleMap = {
    primary:
      'bg-gradient-to-r from-blue-600 to-purple-600 text-white hover:from-blue-500 hover:to-purple-500 shadow-lg shadow-blue-950/50',
    secondary:
      'border border-purple-500/40 bg-purple-500/12 text-purple-200 hover:border-purple-400 hover:bg-purple-500/20',
    subtle:
      'border border-white/15 bg-white/5 text-slate-200 hover:border-blue-400/50 hover:bg-white/10',
  };

  if (valid) {
    return (
      <a
        href={rawUrl}
        target="_blank"
        rel="noopener noreferrer sponsored"
        data-smartlink-id={item.id}
        className={`inline-flex min-h-[46px] items-center justify-center gap-2 rounded-xl px-5 py-2.5 text-sm font-semibold transition-all whitespace-nowrap ${styleMap[variant]} ${className}`}
      >
        <span>{label}</span>
        <ExternalLink className="h-4 w-4 shrink-0" />
      </a>
    );
  }

  return (
    <button
      type="button"
      data-smartlink-id={item.id}
      onClick={() => navigate('/ad-manager?tab=smartlinks')}
      title="Paste your official Adsterra Smartlink URL inside AD_MASTER_CODES.smartlinks"
      className={`inline-flex min-h-[46px] items-center justify-center gap-2 rounded-xl px-5 py-2.5 text-sm font-semibold transition-all whitespace-nowrap ${styleMap[variant]} ${className}`}
    >
      <span>{label}</span>
      <ExternalLink className="h-4 w-4 shrink-0 opacity-80" />
    </button>
  );
}

/**
 * Dedicated Popunder Integration Component (Permitted User-Initiated Only)
 */
export function PopunderIntegration() {
  const { config, updateConfig } = useAdMaster();
  const { navigate } = useRouter();
  const pop = config.popunder;
  const [statusMsg, setStatusMsg] = useState('');

  const handleTrigger = () => {
    if (!config.globalEnabled || !pop.enabled) {
      setStatusMsg('Popunder is disabled. Enable it in AD_MASTER_CODES after pasting your official tag.');
      return;
    }
    const res = triggerUserInitiatedPopunder(
      pop.scriptUrl || pop.code,
      pop.sessionFrequencyCap || 1
    );
    setStatusMsg(res.reason);
  };

  return (
    <div
      id={pop.id}
      data-ad-slot-id={pop.id}
      className="glass-card rounded-2xl p-5"
    >
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <div className="flex flex-wrap items-center gap-2 text-xs text-slate-400">
            <span className="font-mono text-blue-400">{pop.id}</span>
            <span aria-hidden="true">·</span>
            <span>Cap: {pop.sessionFrequencyCap} / session</span>
            <span aria-hidden="true">·</span>
            <span>User-Gesture Only</span>
          </div>
          <h3 className="mt-1 text-base font-bold text-white">
            Popunder Integration Module
          </h3>
          <p className="mt-1 text-xs leading-relaxed text-slate-400">
            {pop.notes}
          </p>
        </div>

        <button
          type="button"
          onClick={() =>
            updateConfig((p) => ({
              ...p,
              popunder: { ...p.popunder, enabled: !p.popunder.enabled },
              formats: {
                ...p.formats,
                popunder: { ...p.formats.popunder, enabled: !p.popunder.enabled },
              },
            }))
          }
          className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-semibold ${
            pop.enabled
              ? 'border-emerald-500/30 bg-emerald-500/10 text-emerald-300'
              : 'border-slate-700 bg-slate-800 text-slate-400'
          }`}
        >
          <Power className="h-3.5 w-3.5" />
          {pop.enabled ? 'Enabled' : 'Disabled'}
        </button>
      </div>

      <div className="mt-4 flex flex-wrap items-center gap-3">
        <button
          type="button"
          onClick={handleTrigger}
          className="inline-flex min-h-[42px] items-center gap-2 rounded-xl border border-blue-500/40 bg-blue-500/15 px-4 py-2 text-xs font-semibold text-blue-200 hover:bg-blue-500/25"
        >
          <MousePointerClick className="h-4 w-4" />
          Verify User-Initiated Activation
        </button>
        <button
          type="button"
          onClick={() => navigate('/ad-manager?tab=popunder')}
          className="inline-flex min-h-[42px] items-center gap-1.5 rounded-xl border border-white/10 bg-white/5 px-4 py-2 text-xs font-medium text-slate-300 hover:bg-white/10"
        >
          <SlidersHorizontal className="h-3.5 w-3.5" />
          Edit Popunder Config
        </button>
      </div>

      {statusMsg && (
        <p className="mt-3 flex items-center gap-2 rounded-xl border border-white/10 bg-[#07090F] px-3.5 py-2.5 text-xs text-slate-300">
          <ShieldCheck className="h-4 w-4 shrink-0 text-blue-400" />
          <span>{statusMsg}</span>
        </p>
      )}
    </div>
  );
}

/**
 * Dedicated Fixed Bottom Social Bar Container with Safe Mobile Clearance
 */
export function FixedSocialBar() {
  const { config } = useAdMaster();
  const { navigate } = useRouter();
  const sb = config.socialBar;
  const mountRef = useRef(null);
  const [dismissed, setDismissed] = useState(false);
  const [isDesktop, setIsDesktop] = useState(() =>
    typeof window !== 'undefined' ? window.innerWidth >= 768 : true
  );

  useEffect(() => {
    const onResize = () => setIsDesktop(window.innerWidth >= 768);
    window.addEventListener('resize', onResize, { passive: true });
    return () => window.removeEventListener('resize', onResize);
  }, []);

  const realCode = hasRealAdCode(sb.code || config.formats.social_bar.code);
  const activeCode = hasRealAdCode(sb.code) ? sb.code : config.formats.social_bar.code;
  const deviceAllowed = isDesktop ? sb.desktopEnabled : sb.mobileEnabled;

  useEffect(() => {
    if (!config.globalEnabled || !sb.enabled || !deviceAllowed || dismissed || !realCode || !mountRef.current) {
      return;
    }
    return mountAdSnippet(mountRef.current, activeCode, {
      singletonKey: 'rzk_fixed_social_bar_singleton',
    });
  }, [config.globalEnabled, sb.enabled, deviceAllowed, dismissed, realCode, activeCode]);

  if (!config.globalEnabled || !sb.enabled || !deviceAllowed || dismissed) return null;
  if (!realCode && !config.showEmptyFallback) return null;

  return (
    <div
      id={`${sb.id}__fixed_bar`}
      data-ad-slot-id={sb.id}
      role="complementary"
      aria-label="Social Bar Advertisement"
      className="fixed inset-x-0 bottom-0 z-30 border-t border-white/10 bg-[#090D18]/95 backdrop-blur-md"
    >
      <div className="mx-auto flex h-13 max-w-7xl items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
        {realCode ? (
          <div ref={mountRef} className="flex flex-1 items-center justify-center overflow-hidden" />
        ) : (
          <div className="flex min-w-0 flex-1 items-center justify-between gap-3 text-xs">
            <div className="flex min-w-0 items-center gap-2">
              <span className="shrink-0 font-mono text-purple-400">{sb.id}</span>
              <span className="hidden text-slate-600 sm:inline" aria-hidden="true">·</span>
              <span className="truncate text-slate-300">
                Fixed Social Bar Container — Replace-Ready (Safe Mobile Clearance Enabled)
              </span>
            </div>
            <button
              type="button"
              onClick={() => navigate('/ad-manager?tab=socialbar')}
              className="shrink-0 rounded-lg border border-blue-500/40 bg-blue-500/15 px-3 py-1 text-[11px] font-semibold text-blue-300 hover:bg-blue-500/25 whitespace-nowrap"
            >
              Configure
            </button>
          </div>
        )}

        {sb.dismissible && (
          <button
            type="button"
            onClick={() => setDismissed(true)}
            aria-label="Close Social Bar"
            className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-slate-400 hover:bg-white/10 hover:text-white"
          >
            <X className="h-4 w-4" />
          </button>
        )}
      </div>
    </div>
  );
}
