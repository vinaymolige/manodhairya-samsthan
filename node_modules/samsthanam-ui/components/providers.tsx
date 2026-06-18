"use client";

import { ThemeProvider } from "next-themes";
import { Toaster } from "sonner";
import { createContext, useContext, useEffect, useMemo } from "react";
import { useLocalStorage } from "@/hooks/use-local-storage";

type AccessibilityState = {
  fontScale: number;
  highContrast: boolean;
  reducedMotion: boolean;
  speakEnabled: boolean;
  setFontScale: (value: number) => void;
  setHighContrast: (value: boolean) => void;
  setReducedMotion: (value: boolean) => void;
  setSpeakEnabled: (value: boolean) => void;
};

const AccessibilityContext = createContext<AccessibilityState | null>(null);

export function AccessibilityProvider({ children }: { children: React.ReactNode }) {
  const [fontScale, setFontScale] = useLocalStorage("a11y-font-scale", 1);
  const [highContrast, setHighContrast] = useLocalStorage("a11y-high-contrast", false);
  const [reducedMotion, setReducedMotion] = useLocalStorage("a11y-reduced-motion", false);
  const [speakEnabled, setSpeakEnabled] = useLocalStorage("a11y-speak-enabled", false);

  useEffect(() => {
    const root = document.documentElement;
    root.style.setProperty("--font-scale", String(fontScale));
    root.dataset.contrast = highContrast ? "high" : "normal";
    root.dataset.motion = reducedMotion ? "reduce" : "full";
  }, [fontScale, highContrast, reducedMotion]);

  useEffect(() => {
    const handler = (event: KeyboardEvent) => {
      if (!event.altKey) return;
      if (event.key === "1") {
        document.getElementById("main-content")?.focus();
      }
      if (event.key === "2") {
        document.getElementById("accessibility-panel")?.focus();
      }
      if (event.key === "3") {
        setHighContrast((value) => !value);
      }
      if (event.key === "4") {
        setSpeakEnabled((value) => !value);
      }
    };

    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [setHighContrast, setSpeakEnabled]);

  const value = useMemo(
    () => ({
      fontScale,
      highContrast,
      reducedMotion,
      speakEnabled,
      setFontScale,
      setHighContrast,
      setReducedMotion,
      setSpeakEnabled
    }),
    [fontScale, highContrast, reducedMotion, speakEnabled, setFontScale, setHighContrast, setReducedMotion, setSpeakEnabled]
  );

  return (
    <AccessibilityContext.Provider value={value}>
      <ThemeProvider attribute="class" defaultTheme="system" enableSystem disableTransitionOnChange>
        {children}
        <Toaster richColors closeButton />
      </ThemeProvider>
    </AccessibilityContext.Provider>
  );
}

export function useAccessibility() {
  const context = useContext(AccessibilityContext);
  if (!context) throw new Error("useAccessibility must be used within AccessibilityProvider");
  return context;
}
