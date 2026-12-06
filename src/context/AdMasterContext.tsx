import React, { createContext, useContext, useEffect, useState } from 'react';
import { AD_MASTER_CODES } from '../config/ads.js';

export type AdMasterConfigType = typeof AD_MASTER_CODES;
export type FormatKey = keyof AdMasterConfigType['formats'];
export type PlacementId = keyof AdMasterConfigType['placements'];

const STORAGE_KEY = 'rozketools_ad_master_cloud_v4';

interface AdMasterContextValue {
  config: AdMasterConfigType;
  updateConfig: (updater: (prev: AdMasterConfigType) => AdMasterConfigType) => void;
  updateFormat: (key: FormatKey, patch: Record<string, unknown>) => void;
  updatePlacement: (slotId: PlacementId, patch: Record<string, unknown>) => void;
  resetAll: () => void;
  importJson: (raw: string) => { ok: boolean; error?: string };
  exportJsFileContent: () => string;
}

const AdMasterContext = createContext<AdMasterContextValue>({
  config: AD_MASTER_CODES,
  updateConfig: () => {},
  updateFormat: () => {},
  updatePlacement: () => {},
  resetAll: () => {},
  importJson: () => ({ ok: false }),
  exportJsFileContent: () => '',
});

function mergeWithDefaults(parsed: Partial<AdMasterConfigType>): AdMasterConfigType {
  const mergedFormats = { ...AD_MASTER_CODES.formats };
  if (parsed.formats) {
    (Object.keys(mergedFormats) as FormatKey[]).forEach((k) => {
      if (parsed.formats?.[k]) {
        mergedFormats[k] = { ...mergedFormats[k], ...parsed.formats[k] } as never;
      }
    });
  }

  const mergedPlacements = { ...AD_MASTER_CODES.placements };
  if (parsed.placements) {
    (Object.keys(mergedPlacements) as PlacementId[]).forEach((id) => {
      if (parsed.placements?.[id]) {
        mergedPlacements[id] = { ...mergedPlacements[id], ...parsed.placements[id] } as never;
      }
    });
  }

  return {
    ...AD_MASTER_CODES,
    ...parsed,
    smartlinks: {
      ...AD_MASTER_CODES.smartlinks,
      ...(parsed.smartlinks || {}),
      mainOffer: {
        ...AD_MASTER_CODES.smartlinks.mainOffer,
        ...(parsed.smartlinks?.mainOffer || {}),
      },
      secondaryCta: {
        ...AD_MASTER_CODES.smartlinks.secondaryCta,
        ...(parsed.smartlinks?.secondaryCta || {}),
      },
      contentRecommendation: {
        ...AD_MASTER_CODES.smartlinks.contentRecommendation,
        ...(parsed.smartlinks?.contentRecommendation || {}),
      },
      offerCards:
        parsed.smartlinks?.offerCards && parsed.smartlinks.offerCards.length > 0
          ? parsed.smartlinks.offerCards
          : AD_MASTER_CODES.smartlinks.offerCards,
    },
    popunder: {
      ...AD_MASTER_CODES.popunder,
      ...(parsed.popunder || {}),
    },
    socialBar: {
      ...AD_MASTER_CODES.socialBar,
      ...(parsed.socialBar || {}),
    },
    formats: mergedFormats,
    placements: mergedPlacements,
  };
}

function loadConfig(): AdMasterConfigType {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return AD_MASTER_CODES;
    return mergeWithDefaults(JSON.parse(raw));
  } catch {
    return AD_MASTER_CODES;
  }
}

export function AdMasterProvider({ children }: { children: React.ReactNode }) {
  const [config, setConfig] = useState<AdMasterConfigType>(loadConfig);

  useEffect(() => {
    (window as unknown as { AD_MASTER_CODES?: AdMasterConfigType }).AD_MASTER_CODES = config;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(config));
    } catch {
      // ignore quota errors
    }
  }, [config]);

  useEffect(() => {
    const token = (config.googleSearchConsoleToken || '').trim();
    const existing = document.head.querySelector('meta[name="google-site-verification"]');
    if (token) {
      if (existing) {
        existing.setAttribute('content', token);
      } else {
        const meta = document.createElement('meta');
        meta.name = 'google-site-verification';
        meta.content = token;
        document.head.appendChild(meta);
      }
    } else if (existing) {
      existing.remove();
    }
  }, [config.googleSearchConsoleToken]);

  const updateConfig = (updater: (prev: AdMasterConfigType) => AdMasterConfigType) => {
    setConfig((prev) => updater(prev));
  };

  const updateFormat = (key: FormatKey, patch: Record<string, unknown>) => {
    setConfig((prev) => ({
      ...prev,
      formats: {
        ...prev.formats,
        [key]: {
          ...prev.formats[key],
          ...patch,
        },
      },
    }));
  };

  const updatePlacement = (slotId: PlacementId, patch: Record<string, unknown>) => {
    setConfig((prev) => ({
      ...prev,
      placements: {
        ...prev.placements,
        [slotId]: {
          ...prev.placements[slotId],
          ...patch,
        },
      },
    }));
  };

  const resetAll = () => {
    setConfig(AD_MASTER_CODES);
  };

  const importJson = (raw: string): { ok: boolean; error?: string } => {
    try {
      const parsed = JSON.parse(raw);
      if (!parsed || typeof parsed !== 'object' || (!parsed.formats && !parsed.placements)) {
        return { ok: false, error: 'Invalid JSON: expected AD_MASTER_CODES formats or placements.' };
      }
      setConfig(mergeWithDefaults(parsed));
      return { ok: true };
    } catch {
      return { ok: false, error: 'Could not parse JSON. Check syntax and try again.' };
    }
  };

  const exportJsFileContent = () =>
    `export const AD_MASTER_CODES = ${JSON.stringify(config, null, 2)};\n`;

  return (
    <AdMasterContext.Provider
      value={{
        config,
        updateConfig,
        updateFormat,
        updatePlacement,
        resetAll,
        importJson,
        exportJsFileContent,
      }}
    >
      {children}
    </AdMasterContext.Provider>
  );
}

export function useAdMaster() {
  return useContext(AdMasterContext);
}
