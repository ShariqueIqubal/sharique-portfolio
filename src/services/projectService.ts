import type { Project } from "../types";
import { projects } from "../data/projects";
// import { getSupabaseClient } from "../lib/supabase";

// Repository for projects.
//
// Current: returns local data from src/data/projects.ts.
// Future: swap the body of each function with a Supabase query, e.g.
//   const { data, error } = await getSupabaseClient()
//     .from('projects').select('*').order('created_at', { ascending: false });
// The async signature is already in place so no UI changes will be needed.

export async function listProjects(): Promise<Project[]> {
  // TODO(supabase): replace with `from('projects').select('*')`
  return projects;
}

export async function getProjectById(id: string): Promise<Project | null> {
  // TODO(supabase): replace with `.eq('id', id).single()`
  return projects.find((p) => p.id === id) ?? null;
}
