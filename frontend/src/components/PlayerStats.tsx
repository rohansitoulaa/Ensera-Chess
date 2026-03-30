import React from "react";
import { usePluginTheme } from "@ensera/plugin-frontend";
import { getChessThemePalette } from "../theme";

interface PlayerStatsProps {
  rating: number;
  ratingChange?: number | null;
}

export default function PlayerStats({
  rating,
  ratingChange,
}: PlayerStatsProps) {
  const theme = usePluginTheme();
  const palette = getChessThemePalette(theme.mode);

  return (
    <div className="flex items-center gap-2 text-sm">
      <span style={{ color: palette.textSecondary }}>ELO</span>
      <span className="font-bold" style={{ color: palette.textPrimary }}>
        {rating}
      </span>
      {ratingChange != null && ratingChange !== 0 && (
        <span
          className="font-medium"
          style={{ color: ratingChange > 0 ? "#16A34A" : "#DC2626" }}
        >
          {ratingChange > 0 ? "+" : ""}
          {ratingChange}
        </span>
      )}
    </div>
  );
}
