/*
  Warnings:

  - You are about to drop the column `relationType` on the `Relation` table. All the data in the column will be lost.
  - A unique constraint covering the columns `[characterAId,characterBId]` on the table `Relation` will be added. If there are existing duplicate values, this will fail.
  - Added the required column `description` to the `Relation` table without a default value. This is not possible if the table is not empty.
  - Added the required column `type` to the `Relation` table without a default value. This is not possible if the table is not empty.

*/
-- DropIndex
DROP INDEX "Relation_characterAId_characterBId_relationType_key";

-- AlterTable
ALTER TABLE "Relation" DROP COLUMN "relationType",
ADD COLUMN     "description" TEXT NOT NULL,
ADD COLUMN     "type" TEXT NOT NULL;

-- CreateTable
CREATE TABLE "Equipment" (
    "id" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "type" TEXT NOT NULL,
    "description" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Equipment_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Skill" (
    "id" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "level" INTEGER NOT NULL,
    "description" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Skill_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "_CharacterToEquipment" (
    "A" TEXT NOT NULL,
    "B" TEXT NOT NULL,

    CONSTRAINT "_CharacterToEquipment_AB_pkey" PRIMARY KEY ("A","B")
);

-- CreateTable
CREATE TABLE "_CharacterToSkill" (
    "A" TEXT NOT NULL,
    "B" TEXT NOT NULL,

    CONSTRAINT "_CharacterToSkill_AB_pkey" PRIMARY KEY ("A","B")
);

-- CreateIndex
CREATE INDEX "_CharacterToEquipment_B_index" ON "_CharacterToEquipment"("B");

-- CreateIndex
CREATE INDEX "_CharacterToSkill_B_index" ON "_CharacterToSkill"("B");

-- CreateIndex
CREATE UNIQUE INDEX "Relation_characterAId_characterBId_key" ON "Relation"("characterAId", "characterBId");

-- AddForeignKey
ALTER TABLE "Relation" ADD CONSTRAINT "Relation_characterAId_fkey" FOREIGN KEY ("characterAId") REFERENCES "Character"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Relation" ADD CONSTRAINT "Relation_characterBId_fkey" FOREIGN KEY ("characterBId") REFERENCES "Character"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "_CharacterToEquipment" ADD CONSTRAINT "_CharacterToEquipment_A_fkey" FOREIGN KEY ("A") REFERENCES "Character"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "_CharacterToEquipment" ADD CONSTRAINT "_CharacterToEquipment_B_fkey" FOREIGN KEY ("B") REFERENCES "Equipment"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "_CharacterToSkill" ADD CONSTRAINT "_CharacterToSkill_A_fkey" FOREIGN KEY ("A") REFERENCES "Character"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "_CharacterToSkill" ADD CONSTRAINT "_CharacterToSkill_B_fkey" FOREIGN KEY ("B") REFERENCES "Skill"("id") ON DELETE CASCADE ON UPDATE CASCADE;
