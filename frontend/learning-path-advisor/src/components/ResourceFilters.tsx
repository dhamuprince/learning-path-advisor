import type { ResourceType, Difficulty } from '../models/LearningResource';
import styles from './ResourceFilters.module.css';

export interface ResourceFiltersValue {
  q: string;
  resourceType: ResourceType | '';
  difficulty: Difficulty | '';
  tag: string;
}

export function ResourceFilters({
  value,
  onChange,
}: {
  value: ResourceFiltersValue;
  onChange: (next: ResourceFiltersValue) => void;
}) {
  return (
    <div className={styles.filters}>
      <input
        className={styles.input}
        placeholder="Search"
        value={value.q}
        onChange={e => onChange({ ...value, q: e.target.value })}
      />

      <select
        className={styles.select}
        value={value.resourceType}
        onChange={e =>
          onChange({ ...value, resourceType: e.target.value as ResourceType })
        }
      >
        <option value="">All Types</option>
        <option value="Article">Article</option>
        <option value="Video">Video</option>
        <option value="Tutorial">Tutorial</option>
        <option value="Course">Course</option>
      </select>

      <select
        className={styles.select}
        value={value.difficulty}
        onChange={e =>
          onChange({ ...value, difficulty: e.target.value as Difficulty })
        }
      >
        <option value="">All Levels</option>
        <option value="Beginner">Beginner</option>
        <option value="Intermediate">Intermediate</option>
        <option value="Advanced">Advanced</option>
      </select>

      <input
        className={styles.input}
        placeholder="Tag"
        value={value.tag}
        onChange={e => onChange({ ...value, tag: e.target.value })}
      />
    </div>
  );
}
