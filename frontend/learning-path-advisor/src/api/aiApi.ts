import type { AiRecommendRequest, AiRecommendResponse } from '../types/ai';

const BASE_URL = 'http://localhost:3000/api/ai/recommend-path';

export async function recommendLearningPath(
  payload: AiRecommendRequest
): Promise<AiRecommendResponse> {
  const res = await fetch(BASE_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });

  if (!res.ok) {
    throw new Error('Failed to generate learning path');
  }

  return res.json();
}
