import React, { useRef, useEffect } from "react";
import { usePluginTheme } from "@ensera/plugin-frontend";
import { getChessThemePalette } from "../theme";

interface MoveHistoryProps {
  moves: string[];
}

export default function MoveHistory({ moves }: MoveHistoryProps) {
  const scrollRef = useRef<HTMLDivElement>(null);
  const theme = usePluginTheme();
  const palette = getChessThemePalette(theme.mode);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [moves.length]);

  if (moves.length === 0) return null;

  const rows: [string, string | null][] = [];
  for (let i = 0; i < moves.length; i += 2) {
    rows.push([moves[i], moves[i + 1] ?? null]);
  }

  return (
    <div
      ref={scrollRef}
      className="w-full max-h-40 overflow-y-auto rounded-lg p-2 text-xs font-mono"
      style={{
        backgroundColor: palette.cardBg,
        border: `1px solid ${palette.border}`,
      }}
    >
      {rows.map(([white, black], i) => (
        <div key={i} className="flex gap-1 py-0.5">
          <span className="w-6 text-right" style={{ color: palette.textMuted }}>
            {i + 1}.
          </span>
          <span className="w-16" style={{ color: palette.textPrimary }}>
            {white}
          </span>
          {black && (
            <span className="w-16" style={{ color: palette.textSecondary }}>
              {black}
            </span>
          )}
        </div>
      ))}
    </div>
  );
}
