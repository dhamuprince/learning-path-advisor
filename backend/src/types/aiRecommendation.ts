import { Difficulty, ResourceType } from '../models/learningResource';

export interface AiRecommendPathRequest {
  goal: string;
  maxItems?: number;
}

export interface AiRecommendedResource {
  id: string;
  title: string;
  difficulty: Difficulty;
  resourceType: ResourceType;
  estimatedMinutes: number;
}

export interface AiRecommendPathResponse {
  summary: string;
  resources: AiRecommendedResource[];
  totalEstimatedMinutes: number;
  explanation: string;
}
