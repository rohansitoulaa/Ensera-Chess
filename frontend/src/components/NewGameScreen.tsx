import React from "react";
import { usePluginTheme } from "@ensera/plugin-frontend";
import { getChessThemePalette } from "../theme";

interface NewGameScreenProps {
  rating: number;
  stats: { wins: number; losses: number; draws: number; gamesPlayed: number } | null;
  onStart: (color: "w" | "b") => void;
}

export default function NewGameScreen({
  rating,
  stats,
  onStart,
}: NewGameScreenProps) {
  const theme = usePluginTheme();
  const palette = getChessThemePalette(theme.mode);

  return (
    <div className="flex flex-col items-center gap-6 py-8">
      <div className="text-center">
        <div className="text-5xl font-bold" style={{ color: palette.textPrimary }}>
          {rating}
        </div>
        <div className="mt-1 text-sm" style={{ color: palette.textSecondary }}>
          ELO Rating
        </div>
      </div>

      {stats && stats.gamesPlayed > 0 && (
        <div className="flex gap-4 text-sm">
          <span style={{ color: "#16A34A" }}>{stats.wins}W</span>
          <span style={{ color: "#DC2626" }}>{stats.losses}L</span>
          <span style={{ color: "#CA8A04" }}>{stats.draws}D</span>
        </div>
      )}

      <div className="text-sm" style={{ color: palette.textSecondary }}>
        Choose your side
      </div>

      <div className="flex gap-4">
        <button
          onClick={() => onStart("w")}
          className="flex flex-col items-center gap-2 rounded-xl px-6 py-4 transition-colors"
          style={{
            backgroundColor: palette.cardBg,
            border: `1px solid ${palette.border}`,
            color: palette.textPrimary,
          }}
          type="button"
        >
          <span className="text-3xl">&#9812;</span>
          <span className="text-sm font-medium">White</span>
        </button>
        <button
          onClick={() => onStart("b")}
          className="flex flex-col items-center gap-2 rounded-xl px-6 py-4 transition-colors"
          style={{
            backgroundColor: palette.cardSubtle,
            border: `1px solid ${palette.accentBorder}`,
            color: palette.textPrimary,
          }}
          type="button"
        >
          <span className="text-3xl">&#9818;</span>
          <span className="text-sm font-medium">Black</span>
        </button>
      </div>
    </div>
  );
}
