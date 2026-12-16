/*
  Warnings:

  - Made the column `previewImage` on table `Project` required. This step will fail if there are existing NULL values in that column.

*/
-- AlterTable
ALTER TABLE "Project" ALTER COLUMN "previewImage" SET NOT NULL;
