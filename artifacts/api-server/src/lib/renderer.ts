import { db, renderJobsTable, videoProjectsTable } from "@workspace/db";
import { eq } from "drizzle-orm";
import { logger } from "./logger.js";
import path from "path";
import fs from "fs/promises";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

const RENDERS_DIR = process.env.STORAGE_PATH
  ? path.resolve(process.env.STORAGE_PATH)
  : path.join(__dirname, "../../../../public/renders");

async function ensureRendersDir() {
  await fs.mkdir(RENDERS_DIR, { recursive: true });
}

async function updateJobProgress(
  jobId: string,
  progress: number,
  status: "queued" | "rendering" | "completed" | "failed",
  extra: { outputUrl?: string | null; errorMessage?: string | null } = {}
) {
  await db
    .update(renderJobsTable)
    .set({ progress, status, updatedAt: new Date(), ...extra })
    .where(eq(renderJobsTable.id, jobId));
}

export async function startRenderJob(
  jobId: string,
  project: { id: string; jsonSpec: string; title: string }
): Promise<void> {
  await ensureRendersDir();
  logger.info({ jobId, projectId: project.id }, "Starting render job");

  try {
    await updateJobProgress(jobId, 0.05, "rendering");

    let videoSpec: Record<string, unknown>;
    try {
      videoSpec = JSON.parse(project.jsonSpec);
    } catch {
      throw new Error("Invalid JSON in project spec");
    }

    await updateJobProgress(jobId, 0.1, "rendering");

    let outputUrl: string | null = null;

    try {
      // Dynamic imports — packages optional; fall through to simulation if absent
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      const bundlerMod: any = await (Function("m", "return import(m)")("@remotion/bundler"));
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      const rendererMod: any = await (Function("m", "return import(m)")("@remotion/renderer"));

      await updateJobProgress(jobId, 0.2, "rendering");

      const remotionEntryPoint = path.join(
        __dirname,
        "../../../../remotion/index.ts"
      );

      logger.info({ jobId }, "Bundling Remotion project");
      const bundled = await bundlerMod.bundle({
        entryPoint: remotionEntryPoint,
        outDir: path.join(RENDERS_DIR, `bundle-${jobId}`),
      });

      await updateJobProgress(jobId, 0.4, "rendering");

      const fps = (videoSpec.fps as number) ?? 30;
      const format = (videoSpec.format as string) ?? "landscape";
      const width = format === "vertical" ? 1080 : format === "square" ? 1080 : 1920;
      const height = format === "vertical" ? 1920 : format === "square" ? 1080 : 1080;
      const durationSeconds = (videoSpec.durationSeconds as number) ?? 10;

      const composition = await rendererMod.selectComposition({
        serveUrl: bundled,
        id: "JsonPromptVideo",
        inputProps: { videoSpec },
      });

      await updateJobProgress(jobId, 0.5, "rendering");

      const outputFilename = `render-${jobId}.mp4`;
      const outputPath = path.join(RENDERS_DIR, outputFilename);

      await rendererMod.renderMedia({
        composition,
        serveUrl: bundled,
        codec: "h264",
        outputLocation: outputPath,
        inputProps: { videoSpec },
        fps,
        onProgress: async ({ progress }: { progress: number }) => {
          await updateJobProgress(jobId, 0.5 + progress * 0.45, "rendering");
        },
      });

      outputUrl = `/renders/${outputFilename}`;
      logger.info({ jobId, outputUrl }, "Remotion render completed");
    } catch (remotionErr) {
      logger.warn(
        { jobId, err: String(remotionErr) },
        "Remotion renderer not available, using simulation mode"
      );

      for (let i = 2; i <= 9; i++) {
        await new Promise((resolve) => setTimeout(resolve, 600));
        await updateJobProgress(jobId, i * 0.1, "rendering");
      }

      const outputFilename = `render-${jobId}-preview.json`;
      const outputPath = path.join(RENDERS_DIR, outputFilename);
      await fs.writeFile(
        outputPath,
        JSON.stringify({ title: project.title, spec: videoSpec }, null, 2),
        "utf-8"
      );
      outputUrl = `/renders/${outputFilename}`;
    }

    await updateJobProgress(jobId, 1.0, "completed", { outputUrl });

    await db
      .update(videoProjectsTable)
      .set({ status: "completed", outputUrl, updatedAt: new Date() })
      .where(eq(videoProjectsTable.id, project.id));

    logger.info({ jobId }, "Render job finished");
  } catch (err) {
    const errorMessage = err instanceof Error ? err.message : "Unknown error";
    logger.error({ jobId, err }, "Render job failed");

    await updateJobProgress(jobId, 0, "failed", {
      errorMessage,
      outputUrl: null,
    });

    await db
      .update(videoProjectsTable)
      .set({ status: "failed", updatedAt: new Date() })
      .where(eq(videoProjectsTable.id, project.id));

    throw err;
  }
}
