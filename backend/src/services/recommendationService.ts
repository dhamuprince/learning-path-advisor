import { LearningResource } from '../models/learningResource';
import { LearningRepository } from '../repositories/learningRepository';
import { RecommendationRequest } from '../types/recommendation';

export class RecommendationService {
  constructor(private repo: LearningRepository) {}

  recommend(input: RecommendationRequest): LearningResource[] {
    let results = this.repo.findByTags(input.interests);

    if (input.difficulty) {
      results = results.filter(
        r => r.difficulty === input.difficulty
      );
    }

    const maxMinutes = input.maxMinutes;

    if (maxMinutes !== undefined) {
      results = results.filter(
        r => r.estimatedMinutes <= maxMinutes
      );
    }

    return results.sort(
      (a, b) => a.estimatedMinutes - b.estimatedMinutes
    );
  }
}
