/*
  Warnings:

  - You are about to drop the column `type` on the `Relation` table. All the data in the column will be lost.
  - Added the required column `relationType` to the `Relation` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "Relation" DROP COLUMN "type",
ADD COLUMN     "relationType" TEXT NOT NULL,
ALTER COLUMN "description" DROP NOT NULL;
