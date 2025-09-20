/*
  Warnings:

  - You are about to drop the column `expansionForId` on the `Game` table. All the data in the column will be lost.

*/
-- CreateTable
CREATE TABLE "_Expansion" (
    "A" INTEGER NOT NULL,
    "B" INTEGER NOT NULL,
    CONSTRAINT "_Expansion_A_fkey" FOREIGN KEY ("A") REFERENCES "Game" ("id") ON DELETE CASCADE ON UPDATE CASCADE,
    CONSTRAINT "_Expansion_B_fkey" FOREIGN KEY ("B") REFERENCES "Game" ("id") ON DELETE CASCADE ON UPDATE CASCADE
);

-- RedefineTables
PRAGMA defer_foreign_keys=ON;
PRAGMA foreign_keys=OFF;
CREATE TABLE "new_Game" (
    "id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "name" TEXT NOT NULL,
    "year" INTEGER NOT NULL,
    "imageUrl" TEXT,
    "minPlayers" INTEGER,
    "maxPlayers" INTEGER
);
INSERT INTO "new_Game" ("id", "imageUrl", "maxPlayers", "minPlayers", "name", "year") SELECT "id", "imageUrl", "maxPlayers", "minPlayers", "name", "year" FROM "Game";
DROP TABLE "Game";
ALTER TABLE "new_Game" RENAME TO "Game";
PRAGMA foreign_keys=ON;
PRAGMA defer_foreign_keys=OFF;

-- CreateIndex
CREATE UNIQUE INDEX "_Expansion_AB_unique" ON "_Expansion"("A", "B");

-- CreateIndex
CREATE INDEX "_Expansion_B_index" ON "_Expansion"("B");
