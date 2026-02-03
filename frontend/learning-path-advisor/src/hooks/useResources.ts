import { useEffect, useState } from 'react';
import type { LearningResource } from '../models/LearningResource';

// interface UseResourcesResult {
//   items: LearningResource[];
//   loading: boolean;
//   error: string | null;
// }

export function useResources(filters: Record<string, string>) {
  const [items, setItems] = useState<LearningResource[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;

    async function fetchResources() {
      try {
        setLoading(true);
        setError(null);

        const params = new URLSearchParams();
        Object.entries(filters).forEach(([key, value]) => {
          if (value) params.append(key, value);
        });

        const query = params.toString();
        const url = query ? `/api/resources?${query}` : `/api/resources`;

        const res = await fetch(url);

        if (!res.ok) {
          throw new Error('Failed to load resources');
        }

        const data = await res.json();

        if (!cancelled) {
          setItems(data.items);
        }
      } catch (err) {
        if (!cancelled) {
          setError(
            err instanceof Error ? err.message : 'Unexpected error'
          );
          setItems([]);
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    }

    fetchResources();

    return () => {
      cancelled = true;
    };
  }, [JSON.stringify(filters)]);

  return { items, loading, error };
}
