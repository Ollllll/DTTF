/*
  Warnings:

  - The primary key for the `LocationDashboards` table will be changed. If it partially fails, the table could be left without primary key constraint.

*/
-- AlterTable
ALTER TABLE "LocationDashboards" DROP CONSTRAINT "LocationDashboards_pkey",
ADD CONSTRAINT "LocationDashboards_pkey" PRIMARY KEY ("locationId", "dashboardId");
