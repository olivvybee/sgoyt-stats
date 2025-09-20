-- CreateTable
CREATE TABLE "Game" (
    "id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "name" TEXT NOT NULL,
    "year" INTEGER NOT NULL,
    "imageUrl" TEXT,
    "minPlayers" INTEGER,
    "maxPlayers" INTEGER,
    "expansionForId" INTEGER,
    CONSTRAINT "Game_expansionForId_fkey" FOREIGN KEY ("expansionForId") REFERENCES "Game" ("id") ON DELETE SET NULL ON UPDATE CASCADE
);

-- CreateTable
CREATE TABLE "Designer" (
    "id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "name" TEXT NOT NULL
);

-- CreateTable
CREATE TABLE "Mechanism" (
    "id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "name" TEXT NOT NULL
);

-- CreateTable
CREATE TABLE "_GameToMechanism" (
    "A" INTEGER NOT NULL,
    "B" INTEGER NOT NULL,
    CONSTRAINT "_GameToMechanism_A_fkey" FOREIGN KEY ("A") REFERENCES "Game" ("id") ON DELETE CASCADE ON UPDATE CASCADE,
    CONSTRAINT "_GameToMechanism_B_fkey" FOREIGN KEY ("B") REFERENCES "Mechanism" ("id") ON DELETE CASCADE ON UPDATE CASCADE
);

-- CreateTable
CREATE TABLE "_DesignerToGame" (
    "A" INTEGER NOT NULL,
    "B" INTEGER NOT NULL,
    CONSTRAINT "_DesignerToGame_A_fkey" FOREIGN KEY ("A") REFERENCES "Designer" ("id") ON DELETE CASCADE ON UPDATE CASCADE,
    CONSTRAINT "_DesignerToGame_B_fkey" FOREIGN KEY ("B") REFERENCES "Game" ("id") ON DELETE CASCADE ON UPDATE CASCADE
);

-- CreateIndex
CREATE UNIQUE INDEX "_GameToMechanism_AB_unique" ON "_GameToMechanism"("A", "B");

-- CreateIndex
CREATE INDEX "_GameToMechanism_B_index" ON "_GameToMechanism"("B");

-- CreateIndex
CREATE UNIQUE INDEX "_DesignerToGame_AB_unique" ON "_DesignerToGame"("A", "B");

-- CreateIndex
CREATE INDEX "_DesignerToGame_B_index" ON "_DesignerToGame"("B");
