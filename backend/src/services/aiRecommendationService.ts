import { LearningRepository } from '../repositories/learningRepository';
import { LearningResource } from '../models/learningResource';
import {
  AiRecommendPathRequest,
  AiRecommendPathResponse,
  AiRecommendedResource,
} from '../types/aiRecommendation';

export class AiRecommendationService {
  constructor(private repo: LearningRepository) {}

  recommendPath(input: AiRecommendPathRequest): AiRecommendPathResponse {
    const { goal, maxItems = 5 } = input;

    const keywords = goal
      .toLowerCase()
      .split(/\s+/)
      .map(k => k.trim())
      .filter(Boolean);

    const beginnerBonusWords = ['start', 'beginner', 'basics', 'introduction'];

    const scored = this.repo.findAll().map(resource => {
      let score = 0;

      const searchableText = `
        ${resource.title}
        ${resource.description}
        ${resource.tags.join(' ')}
      `.toLowerCase();

      for (const keyword of keywords) {
        if (searchableText.includes(keyword)) {
          score++;
        }
      }

      if (
        resource.difficulty === 'Beginner' &&
        beginnerBonusWords.some(word => keywords.includes(word))
      ) {
        score += 2;
      }

      return { resource, score };
    });

    const selected = scored
      .filter(s => s.score > 0)
      .sort((a, b) => b.score - a.score)
      .slice(0, maxItems)
      .map(s => s.resource);

    const resources: AiRecommendedResource[] = selected.map(r => ({
      id: r.id,
      title: r.title,
      difficulty: r.difficulty,
      resourceType: r.resourceType,
      estimatedMinutes: r.estimatedMinutes,
    }));

    const totalEstimatedMinutes = resources.reduce(
      (sum, r) => sum + r.estimatedMinutes,
      0
    );

    return {
      summary: `Here is a suggested learning path for ${goal}.`,
      resources,
      totalEstimatedMinutes,
      explanation: `Selected resources based on keyword matches (${keywords.join(
        ', '
      )}) with preference for beginner-friendly content.`,
    };
  }
}
