-- CreateTable
CREATE TABLE "PlayerRating" (
    "id" TEXT NOT NULL,
    "instanceId" TEXT NOT NULL,
    "userId" TEXT NOT NULL,
    "rating" INTEGER NOT NULL DEFAULT 1200,
    "gamesPlayed" INTEGER NOT NULL DEFAULT 0,
    "wins" INTEGER NOT NULL DEFAULT 0,
    "losses" INTEGER NOT NULL DEFAULT 0,
    "draws" INTEGER NOT NULL DEFAULT 0,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "PlayerRating_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "GameRecord" (
    "id" TEXT NOT NULL,
    "instanceId" TEXT NOT NULL,
    "userId" TEXT NOT NULL,
    "result" TEXT NOT NULL,
    "playerColor" TEXT NOT NULL,
    "finalFen" TEXT NOT NULL,
    "moves" TEXT NOT NULL,
    "moveCount" INTEGER NOT NULL,
    "aiDepth" INTEGER NOT NULL,
    "ratingBefore" INTEGER NOT NULL,
    "ratingAfter" INTEGER NOT NULL,
    "duration" INTEGER,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "GameRecord_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "ActiveGame" (
    "id" TEXT NOT NULL,
    "instanceId" TEXT NOT NULL,
    "userId" TEXT NOT NULL,
    "fen" TEXT NOT NULL,
    "playerColor" TEXT NOT NULL DEFAULT 'w',
    "moves" TEXT NOT NULL DEFAULT '',
    "startedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "ActiveGame_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "PlayerRating_userId_idx" ON "PlayerRating"("userId");

-- CreateIndex
CREATE UNIQUE INDEX "PlayerRating_instanceId_userId_key" ON "PlayerRating"("instanceId", "userId");

-- CreateIndex
CREATE INDEX "GameRecord_instanceId_userId_idx" ON "GameRecord"("instanceId", "userId");

-- CreateIndex
CREATE INDEX "GameRecord_userId_createdAt_idx" ON "GameRecord"("userId", "createdAt");

-- CreateIndex
CREATE UNIQUE INDEX "ActiveGame_instanceId_userId_key" ON "ActiveGame"("instanceId", "userId");
