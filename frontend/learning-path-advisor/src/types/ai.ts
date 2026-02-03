export interface AiRecommendRequest {
  goal: string;
  maxItems?: number;
}

export interface AiRecommendedResource {
  id: string;
  title: string;
  difficulty: string;
  resourceType: string;
  estimatedMinutes: number;
}

export interface AiRecommendResponse {
  summary: string;
  resources: AiRecommendedResource[];
  totalEstimatedMinutes: number;
  explanation: string;
}
