-- CreateEnum
CREATE TYPE "DashboardRole" AS ENUM ('VIEWER', 'EDITOR');

-- CreateTable
CREATE TABLE "DashboardUser" (
    "id" TEXT NOT NULL,
    "dashboardId" TEXT,
    "userId" TEXT,
    "role" "DashboardRole" NOT NULL DEFAULT 'VIEWER',

    CONSTRAINT "DashboardUser_pkey" PRIMARY KEY ("id")
);

-- AddForeignKey
ALTER TABLE "DashboardUser" ADD CONSTRAINT "DashboardUser_dashboardId_fkey" FOREIGN KEY ("dashboardId") REFERENCES "Dashboard"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "DashboardUser" ADD CONSTRAINT "DashboardUser_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE SET NULL ON UPDATE CASCADE;
