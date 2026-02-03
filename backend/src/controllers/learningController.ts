import { Request, Response } from 'express';
import { randomUUID } from 'crypto';
import { LearningRepository } from '../repositories/learningRepository';
import { LearningResource, Difficulty, ResourceType } from '../models/learningResource';
import { CreateLearningResourceRequest } from '../types/createResource';
import { validateCreateResource } from '../validator';
import { ListResourcesQuery } from '../types/listResources';
import { UpdateLearningResourceRequest } from '../types/updateResource';
import { ListResourcesResponse } from '../types/responseType';

const repo = new LearningRepository();

const isValidDifficulty = (value?: string): value is Difficulty =>
  value === 'Beginner' || value === 'Intermediate' || value === 'Advanced';

const isValidResourceType = (value?: string): value is ResourceType =>
  value === 'Article' || value === 'Video' || value === 'Tutorial' || value === 'Course';

export const createResource = async (
  req: Request<{}, {}, CreateLearningResourceRequest>,
  res: Response
): Promise<Response> => {
  try {
    const error = validateCreateResource(req.body);
    if (error) {
      return res.status(400).json({ message: error });
    }

    const now = new Date().toISOString();
    const resource: LearningResource = {
      id: randomUUID(),
      createdAt: now,
      updatedAt: now,
      ...req.body,
    };

    // Even though this is sync now,
    const created = repo.create(resource);
    return res.status(201).send({status:true, message: 'The created LearningResource', data: resource});
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Internal server error';
    return res.status(500).json({message});
  }
};


export const listResources = async (
  req: Request<{}, {}, {}, ListResourcesQuery>,
  res: Response<ListResourcesResponse>
): Promise<Response<ListResourcesResponse>> => {
  try {
    const { q, resourceType, difficulty, tag } = req.query;

    if (difficulty && !isValidDifficulty(difficulty)) {
      return res.status(400).json({
        message: 'Invalid difficulty value',
      });
    }

    if (resourceType && !isValidResourceType(resourceType)) {
      return res.status(400).json({
        message: 'Invalid resourceType value',
      });
    }

    const items = repo.search({
      q,
      resourceType,
      difficulty,
      tag,
    });

    if (items.length === 0) {
      return res.status(404).json({
        message: 'No learning resources found',
      });
    }

    return res.status(200).json({
      items,
      total: items.length,
    });
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Internal server error';
    return res.status(500).json({ message });
  }
};



export const getResourceById = async (
  req: Request<{ id: string }>,
  res: Response<LearningResource | { message: string }>
): Promise<Response> => {
  try {
    const { id } = req.params;

    // Optional: basic ID validation
    if (!id || typeof id !== 'string') {
      return res.status(400).json({
        message: 'Invalid resource id',
      });
    }

    const resource = repo.findById(id);
    if (!resource) {
      return res.status(404).json({
        message: 'Resource not found',
      });
    }

    return res.status(200).json(resource);
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Internal server error';
    return res.status(500).json({message});
  }
};



export const updateResource = async (
  req: Request<{ id: string }, {}, UpdateLearningResourceRequest>,
  res: Response<LearningResource | { message: string }>
): Promise<Response> => {
  try {
    const { id } = req.params;

    if (!id) {
      return res.status(400).json({
        message: 'Invalid resource id',
      });
    }

    const existing = repo.findById(id);
    if (!existing) {
      return res.status(404).json({
        message: 'Resource not found',
      });
    }

    const updatedAt = new Date().toISOString();

    const updated = repo.update(id, {
      ...req.body,
      updatedAt,
    });

    return res.status(200).json(updated!);
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Internal server error';
    return res.status(500).json({message});
  }
};


export const deleteResource = async (
  req: Request<{ id: string }>,
  res: Response<{ message?: string }>
): Promise<Response> => {
  try {
    const { id } = req.params;

    if (!id) {
      return res.status(400).json({
        message: 'Invalid resource id',
      });
    }

    const exists = repo.findById(id);
    if (!exists) {
      return res.status(404).json({
        message: 'Resource not found',
      });
    }

    repo.delete(id);

    // 204 = success with no body
    return res.status(204).send();
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Internal server error';
    return res.status(500).json({message});
  }
};