import { useEffect, useState } from "react";
import type { Project, ServiceResult } from "../types";
import { projects as localProjects } from "../data/projects";
import { listProjects } from "../services/projectService";

// Returns Project[] via the service layer. Seeded synchronously from local
// data so first paint matches the previous embedded-array implementation.
// When the service swaps to Supabase, drop the seed and start with [] — UI
// already supports `loading` and `error` from the envelope.
export function useProjects(): ServiceResult<Project[]> {
  const [data, setData] = useState<Project[]>(localProjects);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<Error | null>(null);

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    listProjects()
      .then((rows) => {
        if (!cancelled) {
          setData(rows);
          setError(null);
        }
      })
      .catch((e) => {
        if (!cancelled) setError(e instanceof Error ? e : new Error(String(e)));
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, []);

  return { data, loading, error };
}
