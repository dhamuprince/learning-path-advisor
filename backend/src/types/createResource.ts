import { ResourceType, Difficulty } from '../models/learningResource';

export interface CreateLearningResourceRequest {
  title: string;
  slug: string;
  description: string;
  resourceType: ResourceType;
  difficulty: Difficulty;
  tags: string[];
  estimatedMinutes: number;
}
