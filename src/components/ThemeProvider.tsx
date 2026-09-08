import React, { createContext, useContext, useEffect, useState } from "react";

type Theme = "dark" | "light";

type PastelPalette = {
  name: string;
  bg: string;
  fg: string;
  muted: string;
  soft: string;
  line: string;
  stripe: string;
  hover: string;
  card: string;
  chip: string;
  accent: string;
  accent2: string;
};

interface ThemeContextType {
  theme: Theme;
  toggleTheme: () => void;
  setTheme: (theme: Theme) => void;
}

const darkPastelPalettes: PastelPalette[] = [
  {
    name: "butter-lilac",
    bg: "#1e1821",
    fg: "#fff6d7",
    muted: "#eac56a",
    soft: "#d89ae9",
    line: "rgba(245, 210, 120, 0.2)",
    stripe: "rgba(216, 154, 233, 0.08)",
    hover: "rgba(245, 210, 120, 0.12)",
    card: "#2d2330",
    chip: "#45324a",
    accent: "#f8d97a",
    accent2: "#d9a3ff",
  },
  {
    name: "mint-rose",
    bg: "#15251d",
    fg: "#f5fff6",
    muted: "#b4e7c3",
    soft: "#f5b9d2",
    line: "rgba(164, 233, 190, 0.2)",
    stripe: "rgba(245, 185, 210, 0.08)",
    hover: "rgba(164, 233, 190, 0.12)",
    card: "#1f332c",
    chip: "#2f4f46",
    accent: "#93e8b8",
    accent2: "#ffb4d1",
  },
  {
    name: "sky-pink",
    bg: "#1d1a2c",
    fg: "#fff7fb",
    muted: "#c7bdff",
    soft: "#ffb0d9",
    line: "rgba(199, 189, 255, 0.2)",
    stripe: "rgba(255, 176, 217, 0.08)",
    hover: "rgba(199, 189, 255, 0.12)",
    card: "#2a2640",
    chip: "#443d63",
    accent: "#b8c0ff",
    accent2: "#ffb8d7",
  },
  {
    name: "peach-lime",
    bg: "#241a18",
    fg: "#fff5ef",
    muted: "#f4b28d",
    soft: "#d9f39a",
    line: "rgba(244, 178, 141, 0.2)",
    stripe: "rgba(217, 243, 154, 0.08)",
    hover: "rgba(244, 178, 141, 0.12)",
    card: "#382d2b",
    chip: "#58433e",
    accent: "#f7b57b",
    accent2: "#d7ef83",
  },
  {
    name: "lavender-mint",
    bg: "#171724",
    fg: "#f8f3ff",
    muted: "#c9b9ff",
    soft: "#a6f0d4",
    line: "rgba(201, 185, 255, 0.2)",
    stripe: "rgba(166, 240, 212, 0.08)",
    hover: "rgba(201, 185, 255, 0.12)",
    card: "#232138",
    chip: "#3f3b5d",
    accent: "#cfb9ff",
    accent2: "#9fe8c9",
  },
];

const lightPastelPalettes: PastelPalette[] = [
  {
    name: "soft-vanilla-pink",
    bg: "#fffaf6",
    fg: "#44233a",
    muted: "#b9648a",
    soft: "#eac5e3",
    line: "rgba(191, 110, 150, 0.16)",
    stripe: "rgba(255, 190, 220, 0.1)",
    hover: "rgba(255, 162, 199, 0.08)",
    card: "#fffdfd",
    chip: "#fbe8f2",
    accent: "#ff9ec7",
    accent2: "#f4d279",
  },
  {
    name: "peach-lavender",
    bg: "#fff5f1",
    fg: "#4b2b31",
    muted: "#d48a73",
    soft: "#c7b6ff",
    line: "rgba(212, 138, 115, 0.18)",
    stripe: "rgba(199, 182, 255, 0.1)",
    hover: "rgba(212, 138, 115, 0.08)",
    card: "#fffdfc",
    chip: "#fce1d9",
    accent: "#ffc39a",
    accent2: "#c9b8ff",
  },
  {
    name: "mint-blush",
    bg: "#f4fff9",
    fg: "#24463c",
    muted: "#5e9c88",
    soft: "#f5b7d0",
    line: "rgba(88, 156, 123, 0.22)",
    stripe: "rgba(245, 183, 208, 0.08)",
    hover: "rgba(88, 156, 123, 0.12)",
    card: "#ffffff",
    chip: "#e7f9ef",
    accent: "#55c598",
    accent2: "#f7bfd7",
  },
  {
    name: "butter-rose",
    bg: "#fffaf0",
    fg: "#473529",
    muted: "#d1a256",
    soft: "#f2a6ce",
    line: "rgba(209, 162, 86, 0.18)",
    stripe: "rgba(242, 166, 206, 0.1)",
    hover: "rgba(209, 162, 86, 0.08)",
    card: "#fffdf9",
    chip: "#fdf1d4",
    accent: "#f6d66a",
    accent2: "#f7b4d2",
  },
  {
    name: "lavender-mint-light",
    bg: "#f9f6ff",
    fg: "#342d4d",
    muted: "#7b6bbd",
    soft: "#9fe7d1",
    line: "rgba(123, 107, 189, 0.18)",
    stripe: "rgba(118, 206, 175, 0.1)",
    hover: "rgba(123, 107, 189, 0.08)",
    card: "#ffffff",
    chip: "#ece6ff",
    accent: "#7fdcb1",
    accent2: "#c8bbff",
  },
];

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

function applyPastelPalette(palette: PastelPalette) {
  const root = document.documentElement;
  root.style.setProperty("--bg", palette.bg);
  root.style.setProperty("--fg", palette.fg);
  root.style.setProperty("--muted", palette.muted);
  root.style.setProperty("--soft", palette.soft);
  root.style.setProperty("--line", palette.line);
  root.style.setProperty("--stripe", palette.stripe);
  root.style.setProperty("--hover", palette.hover);
  root.style.setProperty("--card", palette.card);
  root.style.setProperty("--chip", palette.chip);
  root.style.setProperty("--accent", palette.accent);
  root.style.setProperty("--accent-2", palette.accent2);
}

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [theme, setThemeState] = useState<Theme>(() => {
    if (typeof window !== "undefined") {
      const stored = localStorage.getItem("theme") as Theme;
      if (stored === "dark" || stored === "light") return stored;
      return "dark";
    }
    return "dark";
  });

  useEffect(() => {
    const root = document.documentElement;
    if (theme === "light") {
      root.classList.add("light");
      root.classList.remove("dark");
    } else {
      root.classList.add("dark");
      root.classList.remove("light");
    }
    localStorage.setItem("theme", theme);
  }, [theme]);

  useEffect(() => {
    const palettes = theme === "light" ? lightPastelPalettes : darkPastelPalettes;
    const selected = palettes[Math.floor(Math.random() * palettes.length)];
    applyPastelPalette(selected);
  }, [theme]);

  const toggleTheme = () => {
    setThemeState((prev) => (prev === "dark" ? "light" : "dark"));
  };

  const setTheme = (newTheme: Theme) => {
    setThemeState(newTheme);
  };

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme, setTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error("useTheme must be used within a ThemeProvider");
  }
  return context;
}
