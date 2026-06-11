import { useEffect, useState } from "react";
import type { Research, ServiceResult } from "../types";
import { research as localResearch } from "../data/research";
import { listResearch } from "../services/researchService";

export function useResearch(): ServiceResult<Research[]> {
  const [data, setData] = useState<Research[]>(localResearch);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<Error | null>(null);

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    listResearch()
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
