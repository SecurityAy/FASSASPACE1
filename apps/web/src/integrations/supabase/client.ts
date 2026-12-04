import { createClient, type SupabaseClient } from "@supabase/supabase-js";

const url = import.meta.env.VITE_SUPABASE_URL;
const anonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

/** True when real Supabase credentials are present in .env */
export const isSupabaseConfigured = Boolean(
  url && anonKey && url.startsWith("http") && !anonKey.startsWith("your_"),
);

/**
 * Supabase client, or null when the project is not configured.
 * Without it, the app falls back to the sample data in src/data.
 */
export const supabase: SupabaseClient | null = isSupabaseConfigured
  ? createClient(url as string, anonKey as string, {
      auth: { persistSession: true, autoRefreshToken: true },
    })
  : null;

export const COURSE_MATERIALS_BUCKET = "course-materials";
