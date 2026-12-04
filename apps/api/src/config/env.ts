import { z } from "zod";

const envSchema = z.object({
  NODE_ENV: z.enum(["development", "test", "production"]).default("development"),
  PORT: z.coerce.number().int().min(1).max(65535).default(3001),
  WEB_ORIGIN: z.string().url().transform((value) => new URL(value).origin).default("http://localhost:5173"),
  SUPABASE_URL: z.string().url(),
  SUPABASE_ANON_KEY: z.string().min(1),
  RESEND_API_KEY: z.string().trim().min(1).optional(),
  RESEND_FROM_EMAIL: z.string().trim().email().optional(),
  CONTACT_EMAIL_TO: z.string().trim().email().default("fassauihelp@gmail.com"),
});

export type ApiConfig = z.infer<typeof envSchema>;

export function loadConfig(source: NodeJS.ProcessEnv = process.env): ApiConfig {
  const webOrigin = source.WEB_ORIGIN ?? (source.VERCEL_URL ? `https://${source.VERCEL_URL}` : undefined);
  const parsed = envSchema.safeParse({ ...source, WEB_ORIGIN: webOrigin });
  if (!parsed.success) {
    const missing = parsed.error.issues.map((issue) => issue.path.join(".")).join(", ");
    throw new Error(`Invalid API environment configuration: ${missing}`);
  }
  return parsed.data;
}
