import { Difficulty, ResourceType } from '../models/learningResource';

export interface ListResourcesQuery {
  q?: string;
  resourceType?: ResourceType;
  difficulty?: Difficulty;
  tag?: string;
}
