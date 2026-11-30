import { z } from "zod";

const envSchema = z.object({
  NEXT_PUBLIC_API_BASE_URL: z.url().default("http://localhost:5000/api"),
  NEXT_PUBLIC_MAX_UPLOAD_MB: z.coerce.number().int().positive().default(10),
});

const result = envSchema.safeParse(process.env);

if (!result.success) {
  console.error("Invalid environement variables:", result.error.flatten());
}

/** Single place where environment variables are read and validated. */
export const env = result.data;
