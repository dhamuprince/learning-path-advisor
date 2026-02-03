import { ResourceType, Difficulty } from '../models/learningResource';

export interface UpdateLearningResourceRequest {
  title?: string;
  slug?: string;
  description?: string;
  resourceType?: ResourceType;
  difficulty?: Difficulty;
  tags?: string[];
  estimatedMinutes?: number;
}
