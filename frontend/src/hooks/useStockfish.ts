import { useRef, useEffect, useState, useCallback } from "react";

const STOCKFISH_WORKER_PATH = "vendor/stockfish/stockfish-nnue-16-single.js";

type PendingMoveRequest = {
  resolve: (move: string) => void;
  reject: (error: Error) => void;
};

export function useStockfish() {
  const workerRef = useRef<Worker | null>(null);
  const pendingRequestRef = useRef<PendingMoveRequest | null>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const workerUrl = new URL(STOCKFISH_WORKER_PATH, window.location.href);
    const worker = new Worker(workerUrl);
    workerRef.current = worker;

    let initialized = false;

    worker.onmessage = (e) => {
      const line = typeof e.data === "string" ? e.data : "";

      if (!initialized && line.includes("uciok")) {
        worker.postMessage("isready");
        return;
      }

      if (!initialized && line.includes("readyok")) {
        initialized = true;
        setReady(true);
        return;
      }

      if (line.startsWith("bestmove")) {
        const move = line.split(" ")[1];
        if (move && pendingRequestRef.current) {
          pendingRequestRef.current.resolve(move);
          pendingRequestRef.current = null;
        }
      }
    };

    worker.onerror = () => {
      setReady(false);

      if (pendingRequestRef.current) {
        pendingRequestRef.current.reject(
          new Error("Failed to load the local Stockfish worker."),
        );
        pendingRequestRef.current = null;
      }
    };

    worker.postMessage("uci");

    return () => {
      pendingRequestRef.current?.reject(
        new Error("Stockfish worker terminated before responding."),
      );
      pendingRequestRef.current = null;
      worker.postMessage("quit");
      worker.terminate();
      workerRef.current = null;
      setReady(false);
    };
  }, []);

  const getBestMove = useCallback(
    (fen: string, depth = 10): Promise<string> => {
      return new Promise((resolve, reject) => {
        const worker = workerRef.current;
        if (!worker || !ready) {
          reject(new Error("Stockfish worker not available"));
          return;
        }

        if (pendingRequestRef.current) {
          pendingRequestRef.current.reject(
            new Error("Stockfish is already calculating a move."),
          );
        }

        pendingRequestRef.current = { resolve, reject };
        worker.postMessage(`position fen ${fen}`);
        worker.postMessage(`go depth ${depth}`);
      });
    },
    [ready],
  );

  return { ready, getBestMove };
}
