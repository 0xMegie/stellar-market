-- AlterTable
ALTER TABLE "Dispute" ADD COLUMN "resolutionNotes" TEXT;

-- Backfill: resolved disputes whose outcome holds the admin's free-text
-- description move that text to resolutionNotes. The short code is derived
-- from the job status resolveDispute set at resolution time (CANCELLED means
-- the client won, COMPLETED means the freelancer won). Rows whose job status
-- does not say either way get a NULL outcome. Only resolutionNotes receives
-- the text, so no description is lost.
UPDATE "Dispute" AS d
SET "resolutionNotes" = d."outcome",
    "outcome" = CASE
      WHEN j."status" = 'CANCELLED' THEN 'CLIENT'
      WHEN j."status" = 'COMPLETED' THEN 'FREELANCER'
      ELSE NULL
    END
FROM "Job" AS j
WHERE j."id" = d."jobId"
  AND d."status" = 'RESOLVED'
  AND d."outcome" IS NOT NULL
  AND d."outcome" NOT IN ('CLIENT', 'FREELANCER', 'SPLIT');
