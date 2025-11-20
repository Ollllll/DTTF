/*
  Warnings:

  - The values [UNITY] on the enum `MediaType` will be removed. If these variants are still used in the database, this will fail.

*/
-- AlterEnum
BEGIN;
CREATE TYPE "MediaType_new" AS ENUM ('IMAGE', 'MODEL', 'UNITY_DATA', 'UNITY_BUILD', 'UNITY_LOADER', 'UNITY_FRAMEWORK');
ALTER TABLE "Media" ALTER COLUMN "type" DROP DEFAULT;
ALTER TABLE "Media" ALTER COLUMN "type" TYPE "MediaType_new" USING ("type"::text::"MediaType_new");
ALTER TYPE "MediaType" RENAME TO "MediaType_old";
ALTER TYPE "MediaType_new" RENAME TO "MediaType";
DROP TYPE "MediaType_old";
ALTER TABLE "Media" ALTER COLUMN "type" SET DEFAULT 'IMAGE';
COMMIT;
