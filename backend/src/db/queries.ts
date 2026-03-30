import { prisma } from "./prisma.js";

// ── PlayerRating ──

export async function getOrCreateRating(instanceId: string, userId: string) {
  return prisma.playerRating.upsert({
    where: { instanceId_userId: { instanceId, userId } },
    create: { instanceId, userId },
    update: {},
  });
}

export async function updateRatingAfterGame(
  instanceId: string,
  userId: string,
  newRating: number,
  result: "win" | "loss" | "draw",
) {
  const inc: Record<string, number> = { gamesPlayed: 1 };
  if (result === "win") inc.wins = 1;
  else if (result === "loss") inc.losses = 1;
  else inc.draws = 1;

  return prisma.playerRating.update({
    where: { instanceId_userId: { instanceId, userId } },
    data: {
      rating: newRating,
      ...Object.fromEntries(
        Object.entries(inc).map(([k, v]) => [k, { increment: v }]),
      ),
    },
  });
}

// ── ActiveGame ──

export async function getActiveGame(instanceId: string, userId: string) {
  return prisma.activeGame.findUnique({
    where: { instanceId_userId: { instanceId, userId } },
  });
}

export async function saveActiveGame(
  instanceId: string,
  userId: string,
  fen: string,
  playerColor: string,
  moves: string,
) {
  return prisma.activeGame.upsert({
    where: { instanceId_userId: { instanceId, userId } },
    create: { instanceId, userId, fen, playerColor, moves },
    update: { fen, moves, updatedAt: new Date() },
  });
}

export async function deleteActiveGame(instanceId: string, userId: string) {
  return prisma.activeGame
    .delete({ where: { instanceId_userId: { instanceId, userId } } })
    .catch(() => null);
}

// ── GameRecord ──

export async function recordGame(data: {
  instanceId: string;
  userId: string;
  result: string;
  playerColor: string;
  finalFen: string;
  moves: string;
  moveCount: number;
  aiDepth: number;
  ratingBefore: number;
  ratingAfter: number;
  duration?: number;
}) {
  return prisma.gameRecord.create({ data });
}

export async function getHistory(
  instanceId: string,
  userId: string,
  limit = 20,
  offset = 0,
) {
  return prisma.gameRecord.findMany({
    where: { instanceId, userId },
    orderBy: { createdAt: "desc" },
    take: limit,
    skip: offset,
  });
}

export async function getStats(instanceId: string, userId: string) {
  const rating = await getOrCreateRating(instanceId, userId);
  return {
    rating: rating.rating,
    gamesPlayed: rating.gamesPlayed,
    wins: rating.wins,
    losses: rating.losses,
    draws: rating.draws,
  };
}
