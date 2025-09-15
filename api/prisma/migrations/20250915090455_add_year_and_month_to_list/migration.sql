/*
  Warnings:

  - Added the required column `month` to the `List` table without a default value. This is not possible if the table is not empty.
  - Added the required column `year` to the `List` table without a default value. This is not possible if the table is not empty.

*/
-- RedefineTables
PRAGMA defer_foreign_keys=ON;
PRAGMA foreign_keys=OFF;
CREATE TABLE "new_List" (
    "id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "name" TEXT NOT NULL,
    "year" INTEGER NOT NULL,
    "month" INTEGER NOT NULL,
    "theme" TEXT,
    "announcementPostId" INTEGER NOT NULL,
    "hostId" INTEGER NOT NULL,
    CONSTRAINT "List_hostId_fkey" FOREIGN KEY ("hostId") REFERENCES "User" ("id") ON DELETE RESTRICT ON UPDATE CASCADE
);
INSERT INTO "new_List" ("announcementPostId", "hostId", "id", "name", "theme") SELECT "announcementPostId", "hostId", "id", "name", "theme" FROM "List";
DROP TABLE "List";
ALTER TABLE "new_List" RENAME TO "List";
PRAGMA foreign_keys=ON;
PRAGMA defer_foreign_keys=OFF;
