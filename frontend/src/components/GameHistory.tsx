import React from "react";
import { usePluginTheme } from "@ensera/plugin-frontend";
import { getChessThemePalette } from "../theme";

interface GameEntry {
  id: string;
  result: string;
  playerColor: string;
  moveCount: number;
  ratingBefore: number;
  ratingAfter: number;
  createdAt: string;
}

interface GameHistoryProps {
  games: GameEntry[];
  onClose: () => void;
}

export default function GameHistory({ games, onClose }: GameHistoryProps) {
  const theme = usePluginTheme();
  const palette = getChessThemePalette(theme.mode);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4">
      <div
        className="flex max-h-[80vh] w-full max-w-md flex-col rounded-xl"
        style={{
          backgroundColor: palette.cardBg,
          border: `1px solid ${palette.border}`,
        }}
      >
        <div
          className="flex items-center justify-between border-b p-4"
          style={{ borderColor: palette.border }}
        >
          <h2 className="text-lg font-bold" style={{ color: palette.textPrimary }}>
            Game History
          </h2>
          <button
            onClick={onClose}
            className="text-xl"
            style={{ color: palette.textSecondary }}
            type="button"
          >
            &times;
          </button>
        </div>

        <div className="space-y-2 overflow-y-auto p-4">
          {games.length === 0 && (
            <div className="py-8 text-center" style={{ color: palette.textMuted }}>
              No games played yet
            </div>
          )}

          {games.map((g) => {
            const change = g.ratingAfter - g.ratingBefore;
            const icon =
              g.result === "win" ? "W" : g.result === "loss" ? "L" : "D";
            const iconColor =
              g.result === "win"
                ? "#16A34A"
                : g.result === "loss"
                  ? "#DC2626"
                  : "#CA8A04";

            return (
              <div
                key={g.id}
                className="flex items-center gap-3 rounded-lg p-3"
                style={{ backgroundColor: palette.cardSubtle }}
              >
                <div
                  className="flex h-8 w-8 items-center justify-center rounded-full text-xs font-bold text-white"
                  style={{ backgroundColor: iconColor }}
                >
                  {icon}
                </div>
                <div className="min-w-0 flex-1">
                  <div className="text-sm" style={{ color: palette.textPrimary }}>
                    {g.result === "win"
                      ? "Victory"
                      : g.result === "loss"
                        ? "Defeat"
                        : "Draw"}
                    <span className="ml-2" style={{ color: palette.textMuted }}>
                      as {g.playerColor === "w" ? "White" : "Black"}
                    </span>
                  </div>
                  <div className="text-xs" style={{ color: palette.textMuted }}>
                    {g.moveCount} moves ·{" "}
                    {new Date(g.createdAt).toLocaleDateString()}
                  </div>
                </div>
                <div
                  className="text-sm font-medium"
                  style={{
                    color:
                      change > 0 ? "#16A34A" : change < 0 ? "#DC2626" : palette.textSecondary,
                  }}
                >
                  {change > 0 ? "+" : ""}
                  {change}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
