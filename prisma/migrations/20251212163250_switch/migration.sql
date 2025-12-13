/*
  Warnings:

  - Made the column `characterSetId` on table `Character` required. This step will fail if there are existing NULL values in that column.

*/
-- AlterTable
ALTER TABLE "Character" ALTER COLUMN "characterSetId" SET NOT NULL;
