import { LearningResource } from '../models/learningResource';
import { seededResources } from '../data/seed';
import { ListResourcesQuery } from '../types/listResources';

export class LearningRepository {
  private resources: LearningResource[] = [...seededResources];

  findAll(): LearningResource[] {
    return this.resources;
  }

  findById(id: string): LearningResource | undefined {
    return this.resources.find(r => r.id === id);
  }

  findByTags(tags: string[]): LearningResource[] {
    return this.resources.filter(r =>
      tags.some(tag => r.tags.includes(tag))
    );
  }

  create(resource: LearningResource): void {
    this.resources.push(resource);
  }

  search(filters: ListResourcesQuery): LearningResource[] {
    let results = [...this.resources];

    const { q, resourceType, difficulty, tag } = filters;

    if (q) {
      const query = q.toLowerCase();
      results = results.filter(
        r =>
          r.title.toLowerCase().includes(query) ||
          r.description.toLowerCase().includes(query)
      );
    }

    if (resourceType) {
      results = results.filter(
        r => r.resourceType === resourceType
      );
    }

    if (difficulty) {
      results = results.filter(
        r => r.difficulty === difficulty
      );
    }

    if (tag) {
      results = results.filter(
        r => r.tags.includes(tag)
      );
    }

    return results;
  }

  update(
    id: string,
    updates: Partial<LearningResource>
  ): LearningResource | undefined {
    const index = this.resources.findIndex(r => r.id === id);
    if (index === -1) return undefined;

    this.resources[index] = {
      ...this.resources[index],
      ...updates,
    };

    return this.resources[index];
  }


delete(id: string): boolean {
    const index = this.resources.findIndex(r => r.id === id);
    if (index === -1) {
      return false;
    }

    this.resources.splice(index, 1);
    return true;
  }

}
