import { z } from "zod";

export const videoSpecSchema = z.object({
  title: z.string().min(1, "Title is required"),
  format: z.enum(["vertical", "landscape", "square"], {
    errorMap: () => ({ message: "Format must be vertical, landscape, or square" })
  }),
  durationSeconds: z.number().min(1, "Duration must be at least 1 second"),
  scenes: z.array(
    z.object({
      id: z.string().min(1, "Scene ID is required"),
      type: z.string().min(1, "Scene type is required"),
      duration: z.number().min(0.1, "Scene duration must be positive"),
      props: z.record(z.any()).optional()
    })
  ).min(1, "At least one scene is required")
});

export type VideoSpec = z.infer<typeof videoSpecSchema>;

export const validateJsonSpec = (jsonString: string) => {
  try {
    const parsed = JSON.parse(jsonString);
    const result = videoSpecSchema.safeParse(parsed);
    if (!result.success) {
      return {
        valid: false,
        errors: result.error.errors.map(err => ({
          path: err.path.join('.'),
          message: err.message
        }))
      };
    }
    return { valid: true, data: result.data, errors: [] };
  } catch (e) {
    return {
      valid: false,
      errors: [{ path: "root", message: "Invalid JSON format" }]
    };
  }
};