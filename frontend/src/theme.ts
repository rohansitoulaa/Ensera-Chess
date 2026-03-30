import {
  getFeatureColorTokens,
  type PluginThemeMode,
} from "@ensera/plugin-frontend";

export function getChessThemePalette(mode: PluginThemeMode) {
  const accent = getFeatureColorTokens("#B58863", mode);
  const danger = getFeatureColorTokens("#DC2626", mode);

  return {
    mode,
    isDark: mode === "dark",
    appBg: mode === "dark" ? "#111827" : "#F8FAFC",
    cardBg: mode === "dark" ? "#1F2937" : "#FFFFFF",
    cardSubtle: mode === "dark" ? "#0F172A" : "#F1F5F9",
    border: mode === "dark" ? "#374151" : "#CBD5E1",
    textPrimary: mode === "dark" ? "#F8FAFC" : "#0F172A",
    textSecondary: mode === "dark" ? "#94A3B8" : "#475569",
    textMuted: mode === "dark" ? "#64748B" : "#94A3B8",
    accentSolid: accent.solid,
    accentSurface: accent.surface,
    accentBorder: accent.border,
    accentText: accent.contrastText,
    dangerSolid: danger.solid,
    dangerSurface: danger.surface,
    dangerText: danger.contrastText,
  };
}
