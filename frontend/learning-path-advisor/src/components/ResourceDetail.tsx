import type { LearningResource } from '../models/LearningResource';

export function ResourceDetail({
  resource,
  onClose,
}: {
  resource: LearningResource;
  onClose: () => void;
}) {
  return (
    <>
      <h2>{resource.title}</h2>
      <p>{resource.description}</p>

      <p><strong>Type:</strong> {resource.resourceType}</p>
      <p><strong>Difficulty:</strong> {resource.difficulty}</p>
      <p><strong>Estimated Minutes:</strong> {resource.estimatedMinutes}</p>
      <p><strong>Tags:</strong> {resource.tags.join(', ')}</p>

      <button onClick={onClose}>Close</button>
    </>
  );
}
