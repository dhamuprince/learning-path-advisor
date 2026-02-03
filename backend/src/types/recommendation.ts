import { Difficulty } from '../models/learningResource';

export interface RecommendationRequest {
  interests: string[];
  difficulty?: Difficulty;
  maxMinutes?: number;
}
