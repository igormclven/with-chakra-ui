"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import {
  DEFAULT_LAB_SETTINGS,
  LAB_STORAGE_KEY,
  mergeLabSettings,
  parseLabSettings,
  type LabSettings,
} from "@/lib/lab-settings";

export interface LabContextValue {
  settings: LabSettings;
  ready: boolean;
  updateSettings: (patch: Partial<LabSettings>) => void;
  resetSettings: () => void;
}

const LabContext = createContext<LabContextValue | null>(null);

export function LabProvider({ children }: { children: ReactNode }) {
  const [settings, setSettings] = useState<LabSettings>(DEFAULT_LAB_SETTINGS);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    let active = true;

    queueMicrotask(() => {
      if (!active) return;

      let stored: LabSettings | null = null;

      try {
        const raw = window.localStorage.getItem(LAB_STORAGE_KEY);
        if (raw !== null) {
          stored = parseLabSettings(JSON.parse(raw));
        }
      } catch {
        stored = null;
      }

      if (stored !== null) {
        setSettings(stored);
      }
      setReady(true);
    });

    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    if (!ready) return;

    try {
      window.localStorage.setItem(LAB_STORAGE_KEY, JSON.stringify(settings));
    } catch {
      // Storage may be unavailable or full; the lab still works in memory.
    }
  }, [ready, settings]);

  const updateSettings = useCallback((patch: Partial<LabSettings>) => {
    setSettings((current) => mergeLabSettings(current, patch));
  }, []);

  const resetSettings = useCallback(() => {
    setSettings(DEFAULT_LAB_SETTINGS);
    try {
      window.localStorage.removeItem(LAB_STORAGE_KEY);
    } catch {
      // Ignore storage failures while resetting.
    }
  }, []);

  const value = useMemo<LabContextValue>(
    () => ({ settings, ready, updateSettings, resetSettings }),
    [resetSettings, ready, settings, updateSettings],
  );

  return <LabContext.Provider value={value}>{children}</LabContext.Provider>;
}

export function useLabSettings(): LabContextValue {
  const context = useContext(LabContext);
  if (context === null) {
    throw new Error("useLabSettings debe usarse dentro de LabProvider");
  }
  return context;
}
