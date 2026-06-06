import { Router } from "express";
import { db, videoProjectsTable, renderJobsTable } from "@workspace/db";
import { eq, desc, count, sql } from "drizzle-orm";
import {
  CreateProjectBody,
  UpdateProjectBody,
  GetProjectParams,
  UpdateProjectParams,
  DeleteProjectParams,
  StartRenderParams,
} from "@workspace/api-zod";
import { randomUUID } from "crypto";
import { startRenderJob } from "../lib/renderer.js";

const router = Router();

router.get("/projects", async (req, res) => {
  try {
    const projects = await db
      .select()
      .from(videoProjectsTable)
      .orderBy(desc(videoProjectsTable.createdAt));
    return res.json(
      projects.map((p) => ({
        ...p,
        createdAt: p.createdAt.toISOString(),
        updatedAt: p.updatedAt.toISOString(),
      }))
    );
  } catch (err) {
    req.log.error({ err }, "Failed to list projects");
    return res.status(500).json({ error: "Internal server error" });
  }
});

router.post("/projects", async (req, res) => {
  const body = CreateProjectBody.safeParse(req.body);
  if (!body.success) {
    return res.status(400).json({ error: body.error.message });
  }
  if (!body.data.title.trim()) {
    return res.status(400).json({ error: "title is required" });
  }
  try {
    const id = randomUUID();
    const now = new Date();
    const [project] = await db
      .insert(videoProjectsTable)
      .values({
        id,
        title: body.data.title.trim(),
        jsonSpec: body.data.jsonSpec,
        status: "draft",
        createdAt: now,
        updatedAt: now,
      })
      .returning();
    return res.status(201).json({
      ...project,
      createdAt: project.createdAt.toISOString(),
      updatedAt: project.updatedAt.toISOString(),
    });
  } catch (err) {
    req.log.error({ err }, "Failed to create project");
    return res.status(500).json({ error: "Internal server error" });
  }
});

router.get("/projects/:id", async (req, res) => {
  const params = GetProjectParams.safeParse(req.params);
  if (!params.success) {
    return res.status(400).json({ error: "Invalid id" });
  }
  try {
    const [project] = await db
      .select()
      .from(videoProjectsTable)
      .where(eq(videoProjectsTable.id, params.data.id))
      .limit(1);
    if (!project) {
      return res.status(404).json({ error: "Project not found" });
    }
    return res.json({
      ...project,
      createdAt: project.createdAt.toISOString(),
      updatedAt: project.updatedAt.toISOString(),
    });
  } catch (err) {
    req.log.error({ err }, "Failed to get project");
    return res.status(500).json({ error: "Internal server error" });
  }
});

router.patch("/projects/:id", async (req, res) => {
  const params = UpdateProjectParams.safeParse(req.params);
  if (!params.success) {
    return res.status(400).json({ error: "Invalid id" });
  }
  const body = UpdateProjectBody.safeParse(req.body);
  if (!body.success) {
    return res.status(400).json({ error: body.error.message });
  }
  try {
    const [existing] = await db
      .select()
      .from(videoProjectsTable)
      .where(eq(videoProjectsTable.id, params.data.id))
      .limit(1);
    if (!existing) {
      return res.status(404).json({ error: "Project not found" });
    }
    const [updated] = await db
      .update(videoProjectsTable)
      .set({ ...body.data, updatedAt: new Date() })
      .where(eq(videoProjectsTable.id, params.data.id))
      .returning();
    return res.json({
      ...updated,
      createdAt: updated.createdAt.toISOString(),
      updatedAt: updated.updatedAt.toISOString(),
    });
  } catch (err) {
    req.log.error({ err }, "Failed to update project");
    return res.status(500).json({ error: "Internal server error" });
  }
});

router.delete("/projects/:id", async (req, res) => {
  const params = DeleteProjectParams.safeParse(req.params);
  if (!params.success) {
    return res.status(400).json({ error: "Invalid id" });
  }
  try {
    await db
      .delete(videoProjectsTable)
      .where(eq(videoProjectsTable.id, params.data.id));
    return res.status(204).send();
  } catch (err) {
    req.log.error({ err }, "Failed to delete project");
    return res.status(500).json({ error: "Internal server error" });
  }
});

router.post("/projects/:id/render", async (req, res) => {
  const params = StartRenderParams.safeParse(req.params);
  if (!params.success) {
    return res.status(400).json({ error: "Invalid id" });
  }
  try {
    const [project] = await db
      .select()
      .from(videoProjectsTable)
      .where(eq(videoProjectsTable.id, params.data.id))
      .limit(1);
    if (!project) {
      return res.status(404).json({ error: "Project not found" });
    }
    const jobId = randomUUID();
    const now = new Date();
    const [job] = await db
      .insert(renderJobsTable)
      .values({
        id: jobId,
        projectId: params.data.id,
        status: "queued",
        progress: 0,
        createdAt: now,
        updatedAt: now,
      })
      .returning();

    await db
      .update(videoProjectsTable)
      .set({ status: "rendering", updatedAt: new Date() })
      .where(eq(videoProjectsTable.id, params.data.id));

    startRenderJob(job.id, project).catch((err) => {
      req.log.error({ err, jobId: job.id }, "Render job failed");
    });

    return res.status(202).json({
      ...job,
      createdAt: job.createdAt.toISOString(),
      updatedAt: job.updatedAt.toISOString(),
    });
  } catch (err) {
    req.log.error({ err }, "Failed to start render");
    return res.status(500).json({ error: "Internal server error" });
  }
});

router.get("/dashboard/stats", async (req, res) => {
  try {
    const [[totalRow], [completedRow], [activeRow], [failedRow], recentProjects] =
      await Promise.all([
        db.select({ value: count() }).from(videoProjectsTable),
        db
          .select({ value: count() })
          .from(renderJobsTable)
          .where(eq(renderJobsTable.status, "completed")),
        db
          .select({ value: count() })
          .from(renderJobsTable)
          .where(
            sql`${renderJobsTable.status} IN ('queued','rendering')`
          ),
        db
          .select({ value: count() })
          .from(renderJobsTable)
          .where(eq(renderJobsTable.status, "failed")),
        db
          .select()
          .from(videoProjectsTable)
          .orderBy(desc(videoProjectsTable.createdAt))
          .limit(6),
      ]);
    return res.json({
      totalProjects: Number(totalRow?.value ?? 0),
      completedRenders: Number(completedRow?.value ?? 0),
      activeJobs: Number(activeRow?.value ?? 0),
      failedJobs: Number(failedRow?.value ?? 0),
      recentProjects: recentProjects.map((p) => ({
        ...p,
        createdAt: p.createdAt.toISOString(),
        updatedAt: p.updatedAt.toISOString(),
      })),
    });
  } catch (err) {
    req.log.error({ err }, "Failed to get dashboard stats");
    return res.status(500).json({ error: "Internal server error" });
  }
});

export default router;
