import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";

export type Language = "en" | "hi";

type AppStateContextValue = {
  language: Language;
  setLanguage: (lang: Language) => void;
  isOnline: boolean;
  lastNetworkToast: "offline" | "online" | null;
  clearNetworkToast: () => void;
};

const STORAGE_KEY = "swasthya_saathi_language_v1";

const AppStateContext = createContext<AppStateContextValue | null>(null);

function readLanguage(): Language {
  const raw = localStorage.getItem(STORAGE_KEY);
  return raw === "hi" ? "hi" : "en";
}

export function AppStateProvider({ children }: { children: React.ReactNode }) {
  const [language, setLanguageState] = useState<Language>(() => readLanguage());
  const [isOnline, setIsOnline] = useState<boolean>(() => navigator.onLine);
  const [lastNetworkToast, setLastNetworkToast] = useState<"offline" | "online" | null>(null);

  const setLanguage = useCallback((lang: Language) => {
    setLanguageState(lang);
    localStorage.setItem(STORAGE_KEY, lang);
  }, []);

  useEffect(() => {
    const onOnline = () => {
      setIsOnline(true);
      setLastNetworkToast("online");
    };
    const onOffline = () => {
      setIsOnline(false);
      setLastNetworkToast("offline");
    };

    window.addEventListener("online", onOnline);
    window.addEventListener("offline", onOffline);
    return () => {
      window.removeEventListener("online", onOnline);
      window.removeEventListener("offline", onOffline);
    };
  }, []);

  const clearNetworkToast = useCallback(() => setLastNetworkToast(null), []);

  const value = useMemo<AppStateContextValue>(
    () => ({ language, setLanguage, isOnline, lastNetworkToast, clearNetworkToast }),
    [language, setLanguage, isOnline, lastNetworkToast, clearNetworkToast],
  );

  return <AppStateContext.Provider value={value}>{children}</AppStateContext.Provider>;
}

export function useAppState() {
  const ctx = useContext(AppStateContext);
  if (!ctx) throw new Error("useAppState must be used within <AppStateProvider />");
  return ctx;
}
