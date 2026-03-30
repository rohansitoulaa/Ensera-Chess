import React from "react";
import { usePluginTheme } from "@ensera/plugin-frontend";
import { getChessThemePalette } from "../theme";

interface GameStatusProps {
  status: string;
  isThinking: boolean;
  ratingChange?: number | null;
}

export default function GameStatus({
  status,
  isThinking,
  ratingChange,
}: GameStatusProps) {
  const theme = usePluginTheme();
  const palette = getChessThemePalette(theme.mode);

  let color = palette.textSecondary;

  if (status.includes("you win")) color = "#16A34A";
  else if (status.includes("you lose")) color = "#DC2626";
  else if (status.includes("Draw") || status.includes("Stalemate"))
    color = "#CA8A04";
  else if (status.includes("Check!")) color = "#D97706";

  return (
    <div className="py-2 text-center text-lg font-medium" style={{ color }}>
      {isThinking && (
        <span className="mr-2 inline-block h-2 w-2 animate-pulse rounded-full align-middle" style={{ backgroundColor: "#D97706" }} />
      )}
      {status}
      {ratingChange != null && ratingChange !== 0 && (
        <span
          className="ml-2 text-base"
          style={{ color: ratingChange > 0 ? "#16A34A" : "#DC2626" }}
        >
          ({ratingChange > 0 ? "+" : ""}
          {ratingChange})
        </span>
      )}
    </div>
  );
}
