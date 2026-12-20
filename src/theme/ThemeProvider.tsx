import {
  useEffect,
  useState,
  type ReactNode,
} from "react";
import type { ThemeMode } from "../schemas/portfolio.types";
import { ThemeContext } from "./themeContext";

interface ThemeProviderProps {
  children: ReactNode;
  defaultMode: ThemeMode;
  accent: string;
  portfolioId: string;
  persist?: boolean;
}

export function ThemeProvider({
  children,
  defaultMode,
  accent,
  portfolioId,
  persist = true,
}: ThemeProviderProps) {
  const storageKey = `personastudio-theme-${portfolioId}`;
  const [theme, setTheme] = useState<ThemeMode>(() => {
    if (!persist) {
      return defaultMode;
    }

    const saved = localStorage.getItem(storageKey);
    return saved === "light" || saved === "dark" ? saved : defaultMode;
  });

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    document.documentElement.style.setProperty("--accent", accent);

    if (persist) {
      localStorage.setItem(storageKey, theme);
    }

    const themeColor = document.querySelector<HTMLMetaElement>(
      'meta[name="theme-color"]',
    );
    themeColor?.setAttribute(
      "content",
      theme === "dark" ? "#101014" : "#f7f7f4",
    );
  }, [accent, persist, storageKey, theme]);

  const toggleTheme = () => {
    setTheme((current) => (current === "dark" ? "light" : "dark"));
  };

  return (
    <ThemeContext.Provider value={{ theme, setTheme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}
