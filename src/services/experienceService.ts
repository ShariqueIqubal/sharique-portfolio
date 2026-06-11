import type { Experience } from "../types";
import { experience } from "../data/experience";
// import { getSupabaseClient } from "../lib/supabase";

export async function listExperience(): Promise<Experience[]> {
  // TODO(supabase): replace with
  // `from('experience').select('*').order('start_date', { ascending: false })`
  return experience;
}
