import React, { useEffect, useRef, useState } from 'react';
import { useAdManager } from '../context/AdManagerContext';
import { AdSlotId } from '../types';

interface AdSlotProps {
  slotId: AdSlotId;
  className?: string;
}

/**
 * Policy-compliant, CLS-safe, lazy-loaded Adsterra advertisement slot component.
 *
 * Key monetization & Core Web Vitals safeguards:
 * 1. Fixed min-height reserves layout space before script hydration (prevents CLS).
 * 2. Clearly distinguished with a subtle "Advertisement" label and visual separation.
 * 3. Separate desktop (lg+) and mobile (<lg) visibility controls per slot.
 * 4. Lazy-loads off-screen slots via IntersectionObserver so main tool content loads first.
 * 5. Never fabricates Adsterra scripts: runs official pasted scripts when configured,
 *    or renders a clean publisher preview frame when `showSlotPlaceholdersWhenEmpty` is enabled.
 */
export function AdSlot({ slotId, className = '' }: AdSlotProps) {
  const { settings } = useAdManager();
  const slot = settings.slots[slotId];
  const containerRef = useRef<HTMLDivElement | null>(null);
  const scriptMountRef = useRef<HTMLDivElement | null>(null);
  const [isVisible, setIsVisible] = useState(!slot?.lazyLoad);
  const [isDesktop, setIsDesktop] = useState(() =>
    typeof window !== 'undefined' ? window.innerWidth >= 1024 : true
  );

  useEffect(() => {
    const onResize = () => setIsDesktop(window.innerWidth >= 1024);
    window.addEventListener('resize', onResize, { passive: true });
    return () => window.removeEventListener('resize', onResize);
  }, []);

  useEffect(() => {
    if (!slot || !slot.lazyLoad || isVisible) return;
    const node = containerRef.current;
    if (!node || typeof IntersectionObserver === 'undefined') {
      setIsVisible(true);
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { rootMargin: '200px 0px' }
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, [slot, isVisible]);

  // Detect whether a real Adsterra script tag or invoke URL has been pasted by the publisher
  const trimmedSnippet = (slot?.scriptSnippet || '').trim();
  const hasRealScript =
    trimmedSnippet.length > 0 &&
    !trimmedSnippet.startsWith('<!--') &&
    (trimmedSnippet.includes('<script') || trimmedSnippet.includes('<div'));

  // Mount official Adsterra script safely inside this isolated slot container when visible
  useEffect(() => {
    if (!slot || !settings.globalAdsEnabled || !slot.enabled || !isVisible || !hasRealScript) {
      return;
    }
    const deviceAllowed = isDesktop ? slot.desktopEnabled : slot.mobileEnabled;
    if (!deviceAllowed || !scriptMountRef.current) return;

    const mount = scriptMountRef.current;
    mount.innerHTML = '';

    // Parse snippet and recreate script elements so browsers execute official external Adsterra scripts
    const temp = document.createElement('div');
    temp.innerHTML = trimmedSnippet;
    Array.from(temp.childNodes).forEach((node) => {
      if (node.nodeName === 'SCRIPT') {
        const oldScript = node as HTMLScriptElement;
        const newScript = document.createElement('script');
        Array.from(oldScript.attributes).forEach((attr) => {
          newScript.setAttribute(attr.name, attr.value);
        });
        newScript.async = true;
        if (oldScript.textContent) {
          newScript.textContent = oldScript.textContent;
        }
        mount.appendChild(newScript);
      } else {
        mount.appendChild(node.cloneNode(true));
      }
    });

    return () => {
      mount.innerHTML = '';
    };
  }, [slot, settings.globalAdsEnabled, isVisible, hasRealScript, isDesktop, trimmedSnippet]);

  if (!slot || !settings.globalAdsEnabled || !slot.enabled) {
    return null;
  }

  const deviceAllowed = isDesktop ? slot.desktopEnabled : slot.mobileEnabled;
  if (!deviceAllowed) {
    return null;
  }

  // If no live Adsterra script is pasted AND publisher turned off placeholder preview frames, collapse cleanly
  if (!hasRealScript && !settings.showSlotPlaceholdersWhenEmpty) {
    return null;
  }

  const reservedHeight = isDesktop ? slot.minHeightDesktop : slot.minHeightMobile;
  const activeSizeLabel = isDesktop ? slot.desktopSize : slot.mobileSize;

  return (
    <aside
      ref={containerRef}
      aria-label={`Advertisement: ${slot.name}`}
      data-ad-slot={slot.id}
      data-ad-format={slot.format}
      className={`w-full my-6 select-none ${className}`}
    >
      <div className="mx-auto w-full rounded-xl border border-slate-200/90 bg-slate-50/70 px-3 py-2.5">
        <div className="mb-1.5 flex items-center justify-between text-[11px] font-medium tracking-wide text-slate-400">
          <span>Advertisement</span>
          {!hasRealScript && (
            <span className="font-mono text-[10px] text-slate-400">
              {slot.id} · {activeSizeLabel}
            </span>
          )}
        </div>

        <div
          style={{ minHeight: `${Math.max(reservedHeight, 50)}px` }}
          className="flex w-full items-center justify-center overflow-hidden rounded-lg"
        >
          {hasRealScript ? (
            <div ref={scriptMountRef} className="flex w-full items-center justify-center" />
          ) : (
            <div className="flex w-full flex-col items-center justify-center rounded-lg border border-dashed border-slate-300 bg-white/80 px-4 py-3 text-center">
              <p className="text-xs font-medium text-slate-600">
                Adsterra {slot.format === 'native_banner' ? 'Native Banner' : 'Display Banner'} Slot —{' '}
                <span className="font-mono text-slate-800">{activeSizeLabel}</span>
              </p>
              <p className="mt-0.5 text-[11px] text-slate-400">
                Configure official Adsterra tag in Ad Manager ({slot.id})
              </p>
            </div>
          )}
        </div>
      </div>
    </aside>
  );
}

/**
 * Loads global non-banner Adsterra formats (Social Bar / Popunder) ONLY when:
 * 1. Global ads are enabled
 * 2. That specific format is explicitly enabled for the active device
 * 3. A valid official script URL has been pasted by the publisher
 * 4. Dwell delay has elapsed and per-session frequency cap is respected
 */
export function AdsterraGlobalScripts() {
  const { settings } = useAdManager();

  useEffect(() => {
    if (!settings.globalAdsEnabled) return;
    const isDesktop = window.innerWidth >= 1024;
    const timers: number[] = [];

    const scheduleScript = (
      key: 'socialBar' | 'popunder',
      cfg: typeof settings.socialBar
    ) => {
      const url = cfg.scriptUrl.trim();
      if (!cfg.enabled || !url) return;
      if (isDesktop && !cfg.desktopEnabled) return;
      if (!isDesktop && !cfg.mobileEnabled) return;

      const capKey = `rzk_ad_cap_${key}`;
      const used = Number(window.sessionStorage.getItem(capKey) || '0');
      if (used >= cfg.frequencyCapPerSession) return;

      const timerId = window.setTimeout(() => {
        if (document.querySelector(`script[data-rzk-global="${key}"]`)) return;
        const script = document.createElement('script');
        script.src = url;
        script.async = true;
        script.setAttribute('data-rzk-global', key);
        document.body.appendChild(script);
        window.sessionStorage.setItem(capKey, String(used + 1));
      }, Math.max(cfg.delaySeconds, 5) * 1000);

      timers.push(timerId);
    };

    scheduleScript('socialBar', settings.socialBar);
    scheduleScript('popunder', settings.popunder);

    return () => {
      timers.forEach((id) => window.clearTimeout(id));
    };
  }, [settings]);

  return null;
}
