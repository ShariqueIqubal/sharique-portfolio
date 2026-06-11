// Supabase client placeholder.
//
// The Supabase SDK is intentionally not imported here yet — services currently
// read from local data files (see src/data/*). When the project is ready to
// connect, install `@supabase/supabase-js` and replace `createClient` below.
//
// Environment variables (no hardcoded credentials):
//   VITE_SUPABASE_URL
//   VITE_SUPABASE_ANON_KEY

export const SUPABASE_URL = import.meta.env.VITE_SUPABASE_URL as
  | string
  | undefined;

export const SUPABASE_ANON_KEY = import.meta.env.VITE_SUPABASE_ANON_KEY as
  | string
  | undefined;

export const isSupabaseConfigured = Boolean(
  SUPABASE_URL && SUPABASE_ANON_KEY,
);

// Minimal client shape so services can import a typed handle today and have
// it transparently swap to the real SDK later.
export interface SupabaseClientLike {
  configured: boolean;
  url?: string;
}

let cached: SupabaseClientLike | null = null;

export function getSupabaseClient(): SupabaseClientLike {
  if (cached) return cached;

  // When ready, replace the body of this function with:
  //
  //   import { createClient } from "@supabase/supabase-js";
  //   cached = createClient(SUPABASE_URL!, SUPABASE_ANON_KEY!);
  //
  // Services consume this through getSupabaseClient(), so no component change
  // is required at that point.

  cached = {
    configured: isSupabaseConfigured,
    url: SUPABASE_URL,
  };
  return cached;
}
