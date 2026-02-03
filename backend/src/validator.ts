import { CreateLearningResourceRequest } from '../src/types/createResource';

export function validateCreateResource(
  body: CreateLearningResourceRequest
): string | null {
  if (!body.title?.trim()) return 'title is required';
  if (!body.slug?.trim()) return 'slug is required';
  if (!body.description?.trim()) return 'description is required';
  if (!body.resourceType) return 'resourceType is required';
  if (!body.difficulty) return 'difficulty is required';
  if (!Array.isArray(body.tags)) return 'tags must be an array';
  if (typeof body.estimatedMinutes !== 'number')
    return 'estimatedMinutes must be a number';

  return null;
}
