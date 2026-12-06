import React, { createContext, useContext, useState, useEffect } from 'react';
import { AD_DENSITY_PRESETS, DEFAULT_ADSTERRA_SETTINGS } from '../config/adsterraConfig';
import { AdSlotConfig, AdSlotId, AdsterraSettings } from '../types';

const STORAGE_KEY = 'rozketools_adsterra_settings_v1';

interface AdManagerContextValue {
  settings: AdsterraSettings;
  updateSettings: (updater: (prev: AdsterraSettings) => AdsterraSettings) => void;
  updateSlot: (slotId: AdSlotId, patch: Partial<AdSlotConfig>) => void;
  applyDensityPreset: (preset: 'conservative' | 'balanced' | 'growth') => void;
  resetSettings: () => void;
  importSettingsJson: (jsonText: string) => { ok: boolean; error?: string };
}

const AdManagerContext = createContext<AdManagerContextValue>({
  settings: DEFAULT_ADSTERRA_SETTINGS,
  updateSettings: () => {},
  updateSlot: () => {},
  applyDensityPreset: () => {},
  resetSettings: () => {},
  importSettingsJson: () => ({ ok: false }),
});

function loadStoredSettings(): AdsterraSettings {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_ADSTERRA_SETTINGS;
    const parsed = JSON.parse(raw) as Partial<AdsterraSettings>;
    return {
      ...DEFAULT_ADSTERRA_SETTINGS,
      ...parsed,
      socialBar: {
        ...DEFAULT_ADSTERRA_SETTINGS.socialBar,
        ...(parsed.socialBar || {}),
      },
      popunder: {
        ...DEFAULT_ADSTERRA_SETTINGS.popunder,
        ...(parsed.popunder || {}),
      },
      slots: {
        ...DEFAULT_ADSTERRA_SETTINGS.slots,
        ...(parsed.slots || {}),
      },
    };
  } catch {
    return DEFAULT_ADSTERRA_SETTINGS;
  }
}

export function AdManagerProvider({ children }: { children: React.ReactNode }) {
  const [settings, setSettings] = useState<AdsterraSettings>(loadStoredSettings);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(settings));
    } catch {
      // ignore storage quota errors
    }
  }, [settings]);

  // Inject Google Search Console verification meta tag if configured by publisher
  useEffect(() => {
    const token = settings.googleSearchConsoleToken.trim();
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
  }, [settings.googleSearchConsoleToken]);

  const updateSettings = (updater: (prev: AdsterraSettings) => AdsterraSettings) => {
    setSettings((prev) => updater(prev));
  };

  const updateSlot = (slotId: AdSlotId, patch: Partial<AdSlotConfig>) => {
    setSettings((prev) => ({
      ...prev,
      slots: {
        ...prev.slots,
        [slotId]: {
          ...prev.slots[slotId],
          ...patch,
        },
      },
    }));
  };

  const applyDensityPreset = (presetKey: 'conservative' | 'balanced' | 'growth') => {
    const preset = AD_DENSITY_PRESETS[presetKey];
    setSettings((prev) => {
      const updatedSlots = { ...prev.slots };
      (Object.keys(updatedSlots) as AdSlotId[]).forEach((id) => {
        updatedSlots[id] = {
          ...updatedSlots[id],
          enabled: preset.enabledSlots.includes(id),
        };
      });
      return {
        ...prev,
        slots: updatedSlots,
      };
    });
  };

  const resetSettings = () => {
    setSettings(DEFAULT_ADSTERRA_SETTINGS);
  };

  const importSettingsJson = (jsonText: string): { ok: boolean; error?: string } => {
    try {
      const parsed = JSON.parse(jsonText) as Partial<AdsterraSettings>;
      if (!parsed || typeof parsed !== 'object' || !parsed.slots) {
        return { ok: false, error: 'Invalid configuration JSON: missing "slots" object.' };
      }
      setSettings({
        ...DEFAULT_ADSTERRA_SETTINGS,
        ...parsed,
        socialBar: {
          ...DEFAULT_ADSTERRA_SETTINGS.socialBar,
          ...(parsed.socialBar || {}),
        },
        popunder: {
          ...DEFAULT_ADSTERRA_SETTINGS.popunder,
          ...(parsed.popunder || {}),
        },
        slots: {
          ...DEFAULT_ADSTERRA_SETTINGS.slots,
          ...parsed.slots,
        },
      });
      return { ok: true };
    } catch {
      return { ok: false, error: 'Could not parse JSON. Please verify syntax.' };
    }
  };

  return (
    <AdManagerContext.Provider
      value={{
        settings,
        updateSettings,
        updateSlot,
        applyDensityPreset,
        resetSettings,
        importSettingsJson,
      }}
    >
      {children}
    </AdManagerContext.Provider>
  );
}

export function useAdManager() {
  return useContext(AdManagerContext);
}
