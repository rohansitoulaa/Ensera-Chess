import type { Express } from "express";
import { PluginError } from "@ensera/plugin-backend";
import { withScope } from "../withScope.js";
import {
  getOrCreateRating,
  updateRatingAfterGame,
  getActiveGame,
  saveActiveGame,
  deleteActiveGame,
  recordGame,
  getHistory,
  getStats,
} from "../db/queries.js";
import { calculateNewRating, depthForRating } from "../rating.js";

export function registerGameRoutes(app: Express) {
  // ── Load active game + rating + AI depth ──
  app.get(
    "/api/game",
    withScope(async (instanceId, scope, _req, res) => {
      const [game, rating] = await Promise.all([
        getActiveGame(instanceId, scope.userId),
        getOrCreateRating(instanceId, scope.userId),
      ]);

      const aiDepth = depthForRating(rating.rating);

      res.json({
        game: game
          ? {
              fen: game.fen,
              playerColor: game.playerColor,
              moves: game.moves,
              startedAt: game.startedAt,
            }
          : null,
        rating: rating.rating,
        aiDepth,
      });
    }),
  );

  // ── Start new game ──
  app.post(
    "/api/game/new",
    withScope(async (instanceId, scope, req, res) => {
      const playerColor = req.body?.playerColor === "b" ? "b" : "w";

      await deleteActiveGame(instanceId, scope.userId);

      const rating = await getOrCreateRating(instanceId, scope.userId);
      const aiDepth = depthForRating(rating.rating);

      const startFen =
        "rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1";
      await saveActiveGame(
        instanceId,
        scope.userId,
        startFen,
        playerColor,
        "",
      );

      res.json({
        fen: startFen,
        playerColor,
        rating: rating.rating,
        aiDepth,
      });
    }),
  );

  // ── Save game state (after each move) ──
  app.post(
    "/api/game",
    withScope(async (instanceId, scope, req, res) => {
      const fen = typeof req.body?.fen === "string" ? req.body.fen.trim() : "";
      const moves = typeof req.body?.moves === "string" ? req.body.moves : "";
      const playerColor =
        typeof req.body?.playerColor === "string" ? req.body.playerColor : "w";

      if (!fen) {
        throw new PluginError({
          status: 422,
          code: "VALIDATION_ERROR",
          message: "fen is required",
        });
      }

      await saveActiveGame(instanceId, scope.userId, fen, playerColor, moves);
      res.json({ ok: true });
    }),
  );

  // ── Complete game (record result + update rating) ──
  app.post(
    "/api/game/complete",
    withScope(async (instanceId, scope, req, res) => {
      const { result, finalFen, moves, moveCount, playerColor, duration } =
        req.body ?? {};

      if (!["win", "loss", "draw"].includes(result)) {
        throw new PluginError({
          status: 422,
          code: "VALIDATION_ERROR",
          message: "result must be win, loss, or draw",
        });
      }

      const rating = await getOrCreateRating(instanceId, scope.userId);
      const aiDepth = depthForRating(rating.rating);
      const newRating = calculateNewRating(rating.rating, result, aiDepth);

      await updateRatingAfterGame(
        instanceId,
        scope.userId,
        newRating,
        result,
      );

      await recordGame({
        instanceId,
        userId: scope.userId,
        result,
        playerColor: playerColor || "w",
        finalFen: finalFen || "",
        moves: moves || "",
        moveCount: typeof moveCount === "number" ? moveCount : 0,
        aiDepth,
        ratingBefore: rating.rating,
        ratingAfter: newRating,
        duration: typeof duration === "number" ? duration : undefined,
      });

      await deleteActiveGame(instanceId, scope.userId);

      res.json({
        ratingBefore: rating.rating,
        ratingAfter: newRating,
        ratingChange: newRating - rating.rating,
        result,
      });
    }),
  );

  // ── Abandon / delete active game ──
  app.delete(
    "/api/game",
    withScope(async (instanceId, scope, _req, res) => {
      await deleteActiveGame(instanceId, scope.userId);
      res.json({ ok: true });
    }),
  );

  // ── Game history ──
  app.get(
    "/api/history",
    withScope(async (instanceId, scope, req, res) => {
      const limit = Math.min(Number(req.query?.limit) || 20, 50);
      const offset = Number(req.query?.offset) || 0;
      const games = await getHistory(instanceId, scope.userId, limit, offset);
      res.json({ games });
    }),
  );

  // ── Player stats ──
  app.get(
    "/api/stats",
    withScope(async (instanceId, scope, _req, res) => {
      const stats = await getStats(instanceId, scope.userId);
      res.json(stats);
    }),
  );
}
