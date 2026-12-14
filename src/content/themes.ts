import type { ServiceKey } from "./types";

export type Theme = {
  bg: string;
  surface: string;
  ink: string;
  muted: string;
  line: string;
  accent: string;
  /** accent used as text on bg (contrast-safe) */
  accentText: string;
  onAccent: string;
  soft: string;
  dark: boolean;
  /** LED label on the hub washing machine */
  led: string;
  ring: "enamel" | "bronze" | "brass" | "rose" | "glass" | "magenta";
};

export const hubTheme: Theme = {
  bg: "#F2F5F8",
  surface: "#FFFFFF",
  ink: "#0E1A26",
  muted: "#5A6776",
  line: "rgba(14,26,38,0.09)",
  accent: "#0E1A26",
  accentText: "#0E1A26",
  onAccent: "#FFFFFF",
  soft: "#E4EAF0",
  dark: false,
  led: "",
  ring: "enamel",
};

export const themes: Record<ServiceKey, Theme> = {
  home: {
    bg: "#F7F3F8",
    surface: "#FFFFFF",
    ink: "#1E1226",
    muted: "#6A5C72",
    line: "rgba(30,18,38,0.09)",
    accent: "#5A2A6E",
    accentText: "#5A2A6E",
    onAccent: "#FFFFFF",
    soft: "#ECE1F0",
    dark: false,
    led: "HOME",
    ring: "enamel",
  },
  office: {
    bg: "#13110E",
    surface: "#1D1A16",
    ink: "#F3EDE3",
    muted: "#A79C8B",
    line: "rgba(243,237,227,0.1)",
    accent: "#D3AE73",
    accentText: "#D3AE73",
    onAccent: "#13110E",
    soft: "#2A251E",
    dark: true,
    led: "OFFICE",
    ring: "bronze",
  },
  yacht: {
    bg: "#F1F6FA",
    surface: "#FFFFFF",
    ink: "#0B2236",
    muted: "#52687C",
    line: "rgba(11,34,54,0.09)",
    accent: "#1D6BB0",
    accentText: "#1D6BB0",
    onAccent: "#FFFFFF",
    soft: "#DDEAF5",
    dark: false,
    led: "YACHT",
    ring: "brass",
  },
  dress: {
    bg: "#FBF4F7",
    surface: "#FFFFFF",
    ink: "#2A1222",
    muted: "#7A5F6E",
    line: "rgba(42,18,34,0.09)",
    accent: "#B4508F",
    accentText: "#9C3F78",
    onAccent: "#FFFFFF",
    soft: "#F4E0EB",
    dark: false,
    led: "DRESS",
    ring: "rose",
  },
  ozone: {
    bg: "#0A2A2C",
    surface: "#0F3638",
    ink: "#E8F8F7",
    muted: "#94BDBB",
    line: "rgba(232,248,247,0.1)",
    accent: "#6FE0DA",
    accentText: "#6FE0DA",
    onAccent: "#0A2A2C",
    soft: "#123F41",
    dark: true,
    led: "OZONE",
    ring: "glass",
  },
};

export function themeVars(t: Theme): React.CSSProperties {
  return {
    ["--bg" as string]: t.bg,
    ["--surface" as string]: t.surface,
    ["--ink" as string]: t.ink,
    ["--muted" as string]: t.muted,
    ["--line" as string]: t.line,
    ["--accent" as string]: t.accent,
    ["--accent-text" as string]: t.accentText,
    ["--on-accent" as string]: t.onAccent,
    ["--soft" as string]: t.soft,
    colorScheme: t.dark ? "dark" : "light",
  };
}
