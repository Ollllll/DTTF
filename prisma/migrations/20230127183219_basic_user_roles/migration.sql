-- CreateEnum
CREATE TYPE "UserRole" AS ENUM ('DEMO', 'USER', 'ADMIN');

-- AlterTable
ALTER TABLE "User" ADD COLUMN     "role" "UserRole" NOT NULL DEFAULT 'DEMO';
