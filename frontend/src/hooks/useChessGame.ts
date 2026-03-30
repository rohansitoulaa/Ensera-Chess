import { useRef, useState, useCallback } from "react";
import { Chess } from "chess.js";

function parseStockfishMove(move: string) {
  const from = move.slice(0, 2);
  const to = move.slice(2, 4);
  const promotion = move.length > 4 ? move[4] : undefined;
  return { from, to, promotion };
}

function getGameStatus(
  game: Chess,
  isThinking: boolean,
  playerColor: "w" | "b",
): string {
  if (game.isCheckmate()) {
    return game.turn() === playerColor
      ? "Checkmate -- you lose!"
      : "Checkmate -- you win!";
  }
  if (game.isStalemate()) return "Stalemate -- draw!";
  if (game.isDraw()) return "Draw!";
  if (isThinking) return "Thinking...";
  if (game.isCheck()) return "Check!";
  return game.turn() === playerColor
    ? "Your turn"
    : "AI's turn";
}

function getResult(
  game: Chess,
  playerColor: "w" | "b",
): "win" | "loss" | "draw" | null {
  if (!game.isGameOver()) return null;
  if (game.isCheckmate()) {
    return game.turn() === playerColor ? "loss" : "win";
  }
  return "draw";
}

export interface ChessGameOptions {
  getBestMove: (fen: string, depth?: number) => Promise<string>;
  engineReady: boolean;
  aiDepth: number;
  playerColor: "w" | "b";
  onFenChange?: (fen: string, moves: string) => void;
  onGameOver?: (result: "win" | "loss" | "draw", moves: string, moveCount: number) => void;
}

export function useChessGame(options: ChessGameOptions) {
  const { getBestMove, engineReady, aiDepth, playerColor, onFenChange, onGameOver } =
    options;

  const gameRef = useRef(new Chess());
  const [fen, setFen] = useState(gameRef.current.fen());
  const [isThinking, setIsThinking] = useState(false);
  const [moves, setMoves] = useState<string[]>([]);
  const startTimeRef = useRef(Date.now());

  const game = gameRef.current;
  const status = getGameStatus(game, isThinking, playerColor);
  const isGameOver = game.isGameOver();

  const notifyChange = useCallback(
    (movesArr: string[]) => {
      const fen = gameRef.current.fen();
      setFen(fen);
      onFenChange?.(fen, movesArr.join(" "));
    },
    [onFenChange],
  );

  const checkGameOver = useCallback(
    (movesArr: string[]) => {
      const result = getResult(gameRef.current, playerColor);
      if (result) {
        onGameOver?.(result, movesArr.join(" "), movesArr.length);
      }
    },
    [playerColor, onGameOver],
  );

  const makeAiMove = useCallback(
    async (currentMoves: string[]) => {
      if (gameRef.current.isGameOver() || !engineReady) return;

      setIsThinking(true);
      try {
        const bestMove = await getBestMove(gameRef.current.fen(), aiDepth);
        const parsed = parseStockfishMove(bestMove);

        const result = gameRef.current.move({
          from: parsed.from,
          to: parsed.to,
          promotion: parsed.promotion as any,
        });

        if (result) {
          const newMoves = [...currentMoves, result.san];
          setMoves(newMoves);
          notifyChange(newMoves);
          checkGameOver(newMoves);
        }
      } catch (err) {
        console.error("Stockfish error:", err);
      } finally {
        setIsThinking(false);
      }
    },
    [getBestMove, engineReady, aiDepth, notifyChange, checkGameOver],
  );

  const onDrop = useCallback(
    (sourceSquare: string, targetSquare: string): boolean => {
      if (isThinking || game.isGameOver() || game.turn() !== playerColor)
        return false;

      let result;
      try {
        result = game.move({
          from: sourceSquare,
          to: targetSquare,
          promotion: "q",
        });
      } catch {
        return false;
      }

      if (!result) return false;

      const newMoves = [...moves, result.san];
      setMoves(newMoves);
      notifyChange(newMoves);

      if (game.isGameOver()) {
        checkGameOver(newMoves);
      } else {
        makeAiMove(newMoves);
      }

      return true;
    },
    [game, isThinking, playerColor, moves, notifyChange, checkGameOver, makeAiMove],
  );

  const undoMove = useCallback(() => {
    if (isThinking || moves.length === 0) return;

    // Undo AI move + player move (2 half-moves)
    game.undo(); // undo AI
    game.undo(); // undo player
    const newMoves = moves.slice(0, -2);
    setMoves(newMoves);
    notifyChange(newMoves);
  }, [game, isThinking, moves, notifyChange]);

  const resign = useCallback(() => {
    if (isGameOver) return;
    onGameOver?.("loss", moves.join(" "), moves.length);
  }, [isGameOver, moves, onGameOver]);

  const resetGame = useCallback(
    (color: "w" | "b" = "w") => {
      gameRef.current = new Chess();
      setFen(gameRef.current.fen());
      setMoves([]);
      setIsThinking(false);
      startTimeRef.current = Date.now();
    },
    [],
  );

  const loadGame = useCallback(
    (savedFen: string, savedMoves: string) => {
      try {
        gameRef.current.load(savedFen);
        setFen(savedFen);
        const movesArr = savedMoves
          ? savedMoves.split(" ").filter(Boolean)
          : [];
        setMoves(movesArr);

        // If it's AI's turn, trigger move
        if (
          !gameRef.current.isGameOver() &&
          gameRef.current.turn() !== playerColor
        ) {
          makeAiMove(movesArr);
        }
      } catch {
        gameRef.current.reset();
        setFen(gameRef.current.fen());
        setMoves([]);
      }
    },
    [playerColor, makeAiMove],
  );

  const triggerAiFirst = useCallback(() => {
    if (engineReady && !gameRef.current.isGameOver()) {
      makeAiMove([]);
    }
  }, [engineReady, makeAiMove]);

  return {
    fen,
    status,
    isGameOver,
    isThinking,
    moves,
    moveCount: moves.length,
    onDrop,
    undoMove,
    resign,
    resetGame,
    loadGame,
    triggerAiFirst,
    startTime: startTimeRef.current,
  };
}
