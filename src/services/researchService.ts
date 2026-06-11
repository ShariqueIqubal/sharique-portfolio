import type { Research } from "../types";
import { research } from "../data/research";
// import { getSupabaseClient } from "../lib/supabase";

export async function listResearch(): Promise<Research[]> {
  // TODO(supabase): replace with `from('research').select('*')`
  return research;
}

export async function getResearchById(id: string): Promise<Research | null> {
  // TODO(supabase): replace with `.eq('id', id).single()`
  return research.find((r) => r.id === id) ?? null;
}
