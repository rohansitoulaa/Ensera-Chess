import React, { useEffect, useRef, useState, useCallback } from "react";
import {
  type PluginCtx,
  type PluginRuntime,
  usePluginTheme,
} from "@ensera/plugin-frontend";
import { useStockfish } from "./hooks/useStockfish";
import { useChessGame } from "./hooks/useChessGame";
import GameBoard from "./components/GameBoard";
import GameStatus from "./components/GameStatus";
import PlayerStats from "./components/PlayerStats";
import MoveHistory from "./components/MoveHistory";
import NewGameScreen from "./components/NewGameScreen";
import GameHistory from "./components/GameHistory";
import { getChessThemePalette } from "./theme";

interface AppProps {
  ctx: PluginCtx;
  runtime: PluginRuntime;
}

type Screen = "loading" | "menu" | "playing";

export default function App({ runtime }: AppProps) {
  const { ready: engineReady, getBestMove } = useStockfish();
  const initRef = useRef(false);
  const theme = usePluginTheme();
  const palette = getChessThemePalette(theme.mode);

  const [screen, setScreen] = useState<Screen>("loading");
  const [rating, setRating] = useState(1200);
  const [aiDepth, setAiDepth] = useState(7);
  const [playerColor, setPlayerColor] = useState<"w" | "b">("w");
  const [ratingChange, setRatingChange] = useState<number | null>(null);
  const [stats, setStats] = useState<{
    wins: number;
    losses: number;
    draws: number;
    gamesPlayed: number;
  } | null>(null);
  const [showHistory, setShowHistory] = useState(false);
  const [historyGames, setHistoryGames] = useState<any[]>([]);

  const saveFen = useCallback(
    (fen: string, moves: string) => {
      runtime
        .fetch("/game", {
          method: "POST",
          json: { fen, moves, playerColor },
        })
        .catch(() => {});
    },
    [runtime, playerColor],
  );

  const handleGameOver = useCallback(
    (result: "win" | "loss" | "draw", moves: string, moveCount: number) => {
      const duration = Math.round((Date.now() - game.startTime) / 1000);
      runtime
        .fetch("/game/complete", {
          method: "POST",
          json: {
            result,
            finalFen: game.fen,
            moves,
            moveCount,
            playerColor,
            duration,
          },
        })
        .then((res: any) => {
          if (res?.data) {
            setRating(res.data.ratingAfter);
            setRatingChange(res.data.ratingChange);
          }
        })
        .catch(() => {});
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [runtime, playerColor],
  );

  const game = useChessGame({
    getBestMove,
    engineReady,
    aiDepth,
    playerColor,
    onFenChange: saveFen,
    onGameOver: handleGameOver,
  });

  useEffect(() => {
    if (!engineReady || initRef.current) return;
    initRef.current = true;

    runtime
      .fetch("/game")
      .then((res: any) => {
        const data = res?.data;
        if (data?.game) {
          setRating(data.rating);
          setAiDepth(data.aiDepth);
          setPlayerColor(data.game.playerColor);
          game.loadGame(data.game.fen, data.game.moves || "");
          setScreen("playing");
        } else {
          setRating(data?.rating ?? 1200);
          setAiDepth(data?.aiDepth ?? 7);
          loadStats();
          setScreen("menu");
        }
      })
      .catch(() => {
        setScreen("menu");
      });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [engineReady]);

  const loadStats = useCallback(() => {
    runtime
      .fetch("/stats")
      .then((res: any) => {
        if (res?.data) setStats(res.data);
      })
      .catch(() => {});
  }, [runtime]);

  const handleStartGame = useCallback(
    (color: "w" | "b") => {
      setPlayerColor(color);
      setRatingChange(null);

      runtime
        .fetch("/game/new", { method: "POST", json: { playerColor: color } })
        .then((res: any) => {
          const data = res?.data;
          if (data) {
            setRating(data.rating);
            setAiDepth(data.aiDepth);
          }
          game.resetGame(color);
          setScreen("playing");

          if (color === "b") {
            setTimeout(() => game.triggerAiFirst(), 100);
          }
        })
        .catch(() => {
          game.resetGame(color);
          setScreen("playing");
        });
    },
    [runtime, game],
  );

  const handleNewGame = useCallback(() => {
    runtime.fetch("/game", { method: "DELETE" }).catch(() => {});
    loadStats();
    setRatingChange(null);
    setScreen("menu");
  }, [runtime, loadStats]);

  const handleShowHistory = useCallback(() => {
    runtime
      .fetch("/history")
      .then((res: any) => {
        setHistoryGames(res?.data?.games ?? []);
        setShowHistory(true);
      })
      .catch(() => {
        setShowHistory(true);
      });
  }, [runtime]);

  if (!engineReady || screen === "loading") {
    return (
      <div
        className="flex min-h-full flex-col items-center justify-center py-12"
        style={{ backgroundColor: palette.appBg, color: palette.textSecondary }}
      >
        <div>Loading engine...</div>
      </div>
    );
  }

  return (
    <div
      className="flex min-h-full flex-col items-center px-4 py-4"
      style={{ backgroundColor: palette.appBg, color: palette.textPrimary }}
    >
      <div className="mb-2 flex w-full max-w-md items-center justify-between">
        <h1 className="text-xl font-bold">Chess</h1>
        <div className="flex items-center gap-3">
          <PlayerStats rating={rating} ratingChange={ratingChange} />
          <button
            onClick={handleShowHistory}
            className="text-xs transition-colors"
            style={{ color: palette.textSecondary }}
            type="button"
          >
            History
          </button>
        </div>
      </div>

      {screen === "menu" && (
        <NewGameScreen
          rating={rating}
          stats={stats}
          onStart={handleStartGame}
        />
      )}

      {screen === "playing" && (
        <>
          <GameStatus
            status={game.status}
            isThinking={game.isThinking}
            ratingChange={game.isGameOver ? ratingChange : null}
          />

          <div
            className="my-3 rounded-2xl p-3"
            style={{
              backgroundColor: palette.cardBg,
              border: `1px solid ${palette.border}`,
              boxShadow:
                theme.mode === "dark"
                  ? "0 16px 40px rgba(15, 23, 42, 0.35)"
                  : "0 16px 40px rgba(148, 163, 184, 0.2)",
            }}
          >
            <GameBoard
              fen={game.fen}
              onDrop={game.onDrop}
              disabled={game.isThinking || game.isGameOver}
              orientation={playerColor === "w" ? "white" : "black"}
            />
          </div>

          <div className="mb-3 w-full max-w-md">
            <MoveHistory moves={game.moves} />
          </div>

          <div className="flex gap-3">
            {!game.isGameOver && (
              <>
                <button
                  onClick={game.undoMove}
                  disabled={game.isThinking || game.moves.length < 2}
                  className="rounded-lg px-4 py-2 text-sm font-medium transition-colors disabled:cursor-not-allowed disabled:opacity-40"
                  style={{
                    backgroundColor: palette.cardBg,
                    border: `1px solid ${palette.border}`,
                    color: palette.textPrimary,
                  }}
                  type="button"
                >
                  Undo
                </button>
                <button
                  onClick={game.resign}
                  disabled={game.isThinking}
                  className="rounded-lg px-4 py-2 text-sm font-medium transition-colors disabled:opacity-40"
                  style={{
                    backgroundColor: palette.dangerSurface,
                    border: `1px solid ${palette.dangerSolid}`,
                    color: palette.dangerText,
                  }}
                  type="button"
                >
                  Resign
                </button>
              </>
            )}
            <button
              onClick={handleNewGame}
              className="rounded-lg px-4 py-2 text-sm font-medium transition-colors"
              style={{
                backgroundColor: palette.accentSurface,
                border: `1px solid ${palette.accentBorder}`,
                color: palette.textPrimary,
              }}
              type="button"
            >
              New Game
            </button>
          </div>
        </>
      )}

      {showHistory && (
        <GameHistory
          games={historyGames}
          onClose={() => setShowHistory(false)}
        />
      )}
    </div>
  );
}
