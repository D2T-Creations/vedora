"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useSyncExternalStore,
  type ReactNode,
} from "react";

import {
  getPreferredLanguage,
  getTextScale,
  savePreferredLanguage,
  saveTextScale,
  type TextScale,
} from "@/lib/storage";
import type { ReadingLanguage } from "@/lib/verse-types";

interface PreferencesValue {
  language: ReadingLanguage;
  setLanguage: (language: ReadingLanguage) => void;
  textScale: TextScale;
  setTextScale: (scale: TextScale) => void;
}

const PreferencesContext = createContext<PreferencesValue | null>(null);

const SCALE_VALUES: Record<TextScale, string> = {
  sm: "0.9",
  md: "1",
  lg: "1.18",
};

const subscribePreferences = (onStoreChange: () => void) => {
  window.addEventListener("vedora:preferences-changed", onStoreChange);
  window.addEventListener("storage", onStoreChange);
  return () => {
    window.removeEventListener("vedora:preferences-changed", onStoreChange);
    window.removeEventListener("storage", onStoreChange);
  };
};

const notifyPreferences = () =>
  window.dispatchEvent(new Event("vedora:preferences-changed"));

export function PreferencesProvider({ children }: { children: ReactNode }) {
  const language = useSyncExternalStore(
    subscribePreferences,
    getPreferredLanguage,
    () => "english" as ReadingLanguage,
  );
  const textScale = useSyncExternalStore(
    subscribePreferences,
    getTextScale,
    () => "md" as TextScale,
  );

  useEffect(() => {
    document.documentElement.style.setProperty(
      "--verse-scale",
      SCALE_VALUES[textScale],
    );
    document.documentElement.dataset.textScale = textScale;
  }, [textScale]);

  const setLanguage = useCallback((next: ReadingLanguage) => {
    savePreferredLanguage(next);
    notifyPreferences();
  }, []);

  const setTextScale = useCallback((next: TextScale) => {
    saveTextScale(next);
    notifyPreferences();
  }, []);

  const value = useMemo<PreferencesValue>(
    () => ({ language, setLanguage, textScale, setTextScale }),
    [language, setLanguage, textScale, setTextScale],
  );

  return (
    <PreferencesContext.Provider value={value}>
      {children}
    </PreferencesContext.Provider>
  );
}

export function usePreferences(): PreferencesValue {
  const context = useContext(PreferencesContext);
  if (!context) {
    throw new Error("usePreferences must be used within PreferencesProvider");
  }
  return context;
}
