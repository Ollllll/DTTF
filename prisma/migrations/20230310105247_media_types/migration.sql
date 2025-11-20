-- CreateEnum
CREATE TYPE "MediaType" AS ENUM ('IMAGE', 'MODEL', 'UNITY');

-- AlterTable
ALTER TABLE "Media" ADD COLUMN     "type" "MediaType" NOT NULL DEFAULT 'IMAGE';
