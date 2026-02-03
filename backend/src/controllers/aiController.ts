import { Request, Response } from 'express';
import { LearningRepository } from '../repositories/learningRepository';
import { AiRecommendationService } from '../services/aiRecommendationService';
import {
  AiRecommendPathRequest,
  AiRecommendPathResponse,
} from '../types/aiRecommendation';

const repo = new LearningRepository();
const aiService = new AiRecommendationService(repo);

export const recommendLearningPath = async (
  req: Request<{}, {}, AiRecommendPathRequest>,
  res: Response<AiRecommendPathResponse | { message: string }>
): Promise<Response> => {
  try {
    const { goal, maxItems } = req.body;

    if (!goal || !goal.trim()) {
      return res.status(400).json({
        message: 'goal is required',
      });
    }

    if (typeof maxItems !== 'number' || maxItems <= 0) {
      return res
        .status(400)
        .json({ message: 'maxItems must be a positive number' });
    }

    const result = aiService.recommendPath(req.body);
    return res.status(200).json(result);
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Internal server error';
    return res.status(500).json({message});
  }
};
