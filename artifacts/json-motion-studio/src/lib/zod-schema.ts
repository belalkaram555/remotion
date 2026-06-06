import { z } from "zod";

const hexColor = z
  .string()
  .regex(/^#([0-9A-Fa-f]{3}|[0-9A-Fa-f]{6})$/, "Must be a valid hex color (e.g. #FF0000)");

const elementSchema = z.object({
  type: z.enum(["text", "image", "logo", "shape", "icon", "cta", "price", "badge"]),
  content: z.string(),
  x: z.number().optional(),
  y: z.number().optional(),
  width: z.number().optional(),
  height: z.number().optional(),
  fontSize: z.number().optional(),
  color: z.string().optional(),
  animation: z.enum(["fade", "slide", "zoom", "pop", "none"]).optional(),
});

const sceneSchema = z.object({
  id: z.string().min(1, "Scene ID is required"),
  durationSeconds: z.number().min(0.1, "Scene duration must be positive"),
  headline: z.string().optional().default(""),
  subheadline: z.string().optional().default(""),
  onScreenText: z.string().optional().default(""),
  visualType: z.enum([
    "gradient", "airplane", "route_map", "icons", "image", "video",
    "abstract", "cta", "statistics", "product", "logo"
  ], { errorMap: () => ({ message: "visualType must be one of: gradient, airplane, route_map, icons, image, video, abstract, cta, statistics, product, logo" }) }),
  backgroundUrl: z.string().nullable().optional(),
  imageUrl: z.string().nullable().optional(),
  videoUrl: z.string().nullable().optional(),
  animation: z.enum(["fade", "slide", "zoom", "pop", "parallax", "route_line", "countdown", "none"], {
    errorMap: () => ({ message: "animation must be one of: fade, slide, zoom, pop, parallax, route_line, countdown, none" })
  }).optional().default("fade"),
  layout: z.enum(["center", "top", "bottom", "split", "card", "full_screen"]).optional().default("center"),
  elements: z.array(elementSchema).optional().default([]),
});

const brandSchema = z.object({
  logoUrl: z.string().nullable().optional(),
  primaryColor: hexColor,
  secondaryColor: hexColor,
  accentColor: hexColor,
  backgroundColor: hexColor,
  phone: z.string().nullable().optional(),
  website: z.string().nullable().optional(),
  ctaText: z.string(),
});

const audioSchema = z.object({
  backgroundMusicUrl: z.string().nullable().optional(),
  voiceoverUrl: z.string().nullable().optional(),
  volume: z.number().min(0).max(1).optional().default(0.5),
});

const voiceoverSchema = z.object({
  enabled: z.boolean().optional().default(false),
  script: z.string().optional().default(""),
});

export const videoSpecSchema = z.object({
  title: z.string().min(1, "Title is required"),
  format: z.enum(["vertical", "landscape", "square"], {
    errorMap: () => ({ message: "format must be vertical, landscape, or square" })
  }),
  width: z.number().optional(),
  height: z.number().optional(),
  fps: z.number().min(1).max(120).optional().default(30),
  durationSeconds: z.number().min(1, "Duration must be at least 1 second"),
  style: z.enum(["premium_3d", "travel_ad", "corporate", "educational", "product_promo", "social_media"]).optional(),
  language: z.enum(["ar", "en", "egyptian_arabic"]).optional(),
  direction: z.enum(["rtl", "ltr"]).optional(),
  brand: brandSchema.optional(),
  audio: audioSchema.optional(),
  voiceover: voiceoverSchema.optional(),
  scenes: z.array(sceneSchema).min(1, "At least one scene is required"),
}).superRefine((data, ctx) => {
  // Validate total scene durations match durationSeconds (within 0.1s tolerance)
  const totalSceneDuration = data.scenes.reduce((sum, s) => sum + s.durationSeconds, 0);
  if (Math.abs(totalSceneDuration - data.durationSeconds) > 0.1) {
    ctx.addIssue({
      code: z.ZodIssueCode.custom,
      path: ["durationSeconds"],
      message: `Total scene durations (${totalSceneDuration}s) must equal durationSeconds (${data.durationSeconds}s)`,
    });
  }
  // Arabic language must use RTL
  if (data.language && ["ar", "egyptian_arabic"].includes(data.language) && data.direction === "ltr") {
    ctx.addIssue({
      code: z.ZodIssueCode.custom,
      path: ["direction"],
      message: "Arabic language requires direction: rtl",
    });
  }
});

export type VideoSpec = z.infer<typeof videoSpecSchema>;

export const validateJsonSpec = (jsonString: string): {
  valid: boolean;
  data?: VideoSpec;
  errors: { path: string; message: string }[];
} => {
  try {
    const parsed = JSON.parse(jsonString);
    const result = videoSpecSchema.safeParse(parsed);
    if (!result.success) {
      return {
        valid: false,
        errors: result.error.errors.map((err) => ({
          path: err.path.length > 0 ? err.path.join(".") : "root",
          message: err.message,
        })),
      };
    }
    return { valid: true, data: result.data, errors: [] };
  } catch {
    return {
      valid: false,
      errors: [{ path: "JSON syntax", message: "Invalid JSON — check for missing quotes, commas, or brackets" }],
    };
  }
};
