import { useState } from 'react';
import { recommendLearningPath } from '../api/aiApi';
import type { AiRecommendResponse } from '../types/ai';

export function useAiRecommendation() {
  const [data, setData] = useState<AiRecommendResponse | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const generate = async (goal: string, maxItems?: number) => {
    try {
      setLoading(true);
      setError(null);

      const result = await recommendLearningPath({ goal, maxItems });
      setData(result);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unknown error');
      setData(null);
    } finally {
      setLoading(false);
    }
  };

  return { data, loading, error, generate };
}
