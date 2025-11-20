-- DropForeignKey
ALTER TABLE "LocationDashboards" DROP CONSTRAINT "LocationDashboards_dashboardId_fkey";

-- DropForeignKey
ALTER TABLE "LocationDashboards" DROP CONSTRAINT "LocationDashboards_locationId_fkey";

-- AlterTable
ALTER TABLE "Location" ADD COLUMN     "matterport" TEXT;

-- AddForeignKey
ALTER TABLE "LocationDashboards" ADD CONSTRAINT "LocationDashboards_dashboardId_fkey" FOREIGN KEY ("dashboardId") REFERENCES "Dashboard"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "LocationDashboards" ADD CONSTRAINT "LocationDashboards_locationId_fkey" FOREIGN KEY ("locationId") REFERENCES "Location"("id") ON DELETE CASCADE ON UPDATE CASCADE;
