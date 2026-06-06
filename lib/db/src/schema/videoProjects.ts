import { pgTable, text, timestamp, pgEnum } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod/v4";

export const projectStatusEnum = pgEnum("project_status", [
  "draft",
  "rendering",
  "completed",
  "failed",
]);

export const videoProjectsTable = pgTable("video_projects", {
  id: text("id").primaryKey(),
  title: text("title").notNull(),
  jsonSpec: text("json_spec").notNull(),
  status: projectStatusEnum("status").notNull().default("draft"),
  outputUrl: text("output_url"),
  thumbnailUrl: text("thumbnail_url"),
  createdAt: timestamp("created_at").notNull().defaultNow(),
  updatedAt: timestamp("updated_at").notNull().defaultNow(),
});

export const insertVideoProjectSchema = createInsertSchema(videoProjectsTable).omit({
  createdAt: true,
  updatedAt: true,
});

export type InsertVideoProject = z.infer<typeof insertVideoProjectSchema>;
export type VideoProject = typeof videoProjectsTable.$inferSelect;
