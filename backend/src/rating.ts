/**
 * Simple ELO-like rating system for chess vs Stockfish.
 *
 * Since the opponent is an engine (not a rated player), we use a
 * pseudo-opponent rating derived from the AI depth to calculate
 * expected scores and rating changes.
 */

const DEPTH_TO_PSEUDO_RATING: Record<number, number> = {
  3: 600,
  5: 900,
  7: 1200,
  10: 1500,
  13: 1800,
  16: 2100,
};

function pseudoRatingForDepth(depth: number): number {
  const entries = Object.entries(DEPTH_TO_PSEUDO_RATING)
    .map(([d, r]) => [Number(d), r] as [number, number])
    .sort((a, b) => a[0] - b[0]);

  for (const [d, r] of entries) {
    if (depth <= d) return r;
  }
  return 2100;
}

export function calculateNewRating(
  currentRating: number,
  result: "win" | "loss" | "draw",
  aiDepth: number,
): number {
  const K = 32;
  const opponentRating = pseudoRatingForDepth(aiDepth);

  const expected =
    1 / (1 + Math.pow(10, (opponentRating - currentRating) / 400));

  const actual = result === "win" ? 1 : result === "draw" ? 0.5 : 0;

  const newRating = Math.round(currentRating + K * (actual - expected));
  return Math.max(100, newRating); // floor at 100
}

export function depthForRating(rating: number): number {
  if (rating < 800) return 3;
  if (rating < 1000) return 5;
  if (rating < 1200) return 7;
  if (rating < 1500) return 10;
  if (rating < 1800) return 13;
  return 16;
}
