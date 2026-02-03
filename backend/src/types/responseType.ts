import { LearningResource } from "../models/learningResource";

export type ListResourcesResponse =
  | { items: LearningResource[]; total: number }
  | { message: string };