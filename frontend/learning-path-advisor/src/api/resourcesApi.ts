import type { LearningResource } from '../models/learningResource';

const BASE_URL = 'http://localhost:3000/api/resources';

export interface ResourceQuery {
  q?: string;
  resourceType?: string;
  difficulty?: string;
  tag?: string;
}

export async function fetchResources(
  query: ResourceQuery
): Promise<LearningResource[]> {
  const params = new URLSearchParams();

  if (query.q) params.append('q', query.q);
  if (query.resourceType) params.append('resourceType', query.resourceType);
  if (query.difficulty) params.append('difficulty', query.difficulty);
  if (query.tag) params.append('tag', query.tag);

  const res = await fetch(`${BASE_URL}?${params.toString()}`);
  if (!res.ok) {
    throw new Error('Failed to fetch resources');
  }
  const data = await res.json();
  return data.items;
}
