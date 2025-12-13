-- AlterTable
ALTER TABLE "Character" ADD COLUMN     "characterSetId" TEXT;

-- CreateTable
CREATE TABLE "CharacterSet" (
    "id" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "description" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "CharacterSet_pkey" PRIMARY KEY ("id")
);

-- AddForeignKey
ALTER TABLE "Character" ADD CONSTRAINT "Character_characterSetId_fkey" FOREIGN KEY ("characterSetId") REFERENCES "CharacterSet"("id") ON DELETE CASCADE ON UPDATE CASCADE;
