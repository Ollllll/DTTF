-- CreateTable
CREATE TABLE "OldAppsOwned" (
    "id" TEXT NOT NULL,
    "tag" TEXT NOT NULL,
    "ownerId" TEXT,

    CONSTRAINT "OldAppsOwned_pkey" PRIMARY KEY ("id")
);

-- AddForeignKey
ALTER TABLE "OldAppsOwned" ADD CONSTRAINT "OldAppsOwned_ownerId_fkey" FOREIGN KEY ("ownerId") REFERENCES "User"("id") ON DELETE SET NULL ON UPDATE CASCADE;
