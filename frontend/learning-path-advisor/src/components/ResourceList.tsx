import type { LearningResource } from '../models/LearningResource';

export function ResourceList({
  items,
  onSelect,
}: {
  items: LearningResource[];
  onSelect: (resource: LearningResource) => void;
}) {
  if (items.length === 0) {
    return <p>No resources found</p>;
  }

  return (
    <ul>
      {items.map(r => (
        <li
          key={r.id}
          onClick={() => onSelect(r)}
          style={{ cursor: 'pointer', marginBottom: '8px' }}
        >
          <strong>{r.title}</strong> — {r.resourceType},{' '}
          {r.difficulty}, {r.estimatedMinutes} min
        </li>
      ))}
    </ul>
  );
}
