import { Router } from "express";
import { db, renderJobsTable } from "@workspace/db";
import { eq, desc } from "drizzle-orm";
import { GetJobParams } from "@workspace/api-zod";

const router = Router();

router.get("/jobs", async (req, res) => {
  try {
    const jobs = await db
      .select()
      .from(renderJobsTable)
      .orderBy(desc(renderJobsTable.createdAt));
    return res.json(
      jobs.map((j) => ({
        ...j,
        createdAt: j.createdAt.toISOString(),
        updatedAt: j.updatedAt.toISOString(),
      }))
    );
  } catch (err) {
    req.log.error({ err }, "Failed to list jobs");
    return res.status(500).json({ error: "Internal server error" });
  }
});

router.get("/jobs/:id", async (req, res) => {
  const params = GetJobParams.safeParse(req.params);
  if (!params.success) {
    return res.status(400).json({ error: "Invalid id" });
  }
  try {
    const [job] = await db
      .select()
      .from(renderJobsTable)
      .where(eq(renderJobsTable.id, params.data.id))
      .limit(1);
    if (!job) {
      return res.status(404).json({ error: "Job not found" });
    }
    return res.json({
      ...job,
      createdAt: job.createdAt.toISOString(),
      updatedAt: job.updatedAt.toISOString(),
    });
  } catch (err) {
    req.log.error({ err }, "Failed to get job");
    return res.status(500).json({ error: "Internal server error" });
  }
});

export default router;
