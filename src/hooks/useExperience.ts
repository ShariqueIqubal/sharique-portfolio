import { useEffect, useState } from "react";
import type { Experience, ServiceResult } from "../types";
import { experience as localExperience } from "../data/experience";
import { listExperience } from "../services/experienceService";

export function useExperience(): ServiceResult<Experience[]> {
  const [data, setData] = useState<Experience[]>(localExperience);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<Error | null>(null);

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    listExperience()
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
