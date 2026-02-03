import { useState } from 'react';
import { useAiRecommendation } from '../hooks/useAiRecommendation';


export function AiAdvisorPanel({
  onSelectResource,
}: {
  onSelectResource: (id: string) => void;
}) {
  const [goal, setGoal] = useState('');
  const [maxItems, setMaxItems] = useState<number | ''>(4);

  const { data, loading, error, generate } = useAiRecommendation();

  const handleSubmit = () => {
    if (!goal.trim()) return;
    generate(goal, typeof maxItems === 'number' ? maxItems : undefined);
  };

  return (
    <section className="panel ai-panel">
      <h2>AI Learning Path Advisor</h2>

      <div className="field">
        <label>Describe your learning goal</label>
        <textarea
          value={goal}
          onChange={e => setGoal(e.target.value)}
          rows={3}
        />
      </div>

      <div className="field">
        <label>Max items (optional)</label>
        <input
          type="number"
          value={maxItems}
          onChange={e =>
            setMaxItems(e.target.value ? Number(e.target.value) : '')
          }
        />
      </div>

      <button onClick={handleSubmit} disabled={loading}>
        Generate Recommendation
      </button>

      {loading && <p>Generating learning path...</p>}
      {error && <p>{error}</p>}

      {data && (
        <div className="result">
          <h3>{data.summary}</h3>

          <ul>
            {data.resources.map(r => (
              <li key={r.id}>
                <button onClick={() => onSelectResource(r.id)}>
                  {r.title}
                </button>{' '}
                ({r.resourceType}, {r.estimatedMinutes} min)
              </li>
            ))}
          </ul>

          <p>
            <strong>Total time:</strong> {data.totalEstimatedMinutes} minutes
          </p>

          <p>
            <em>{data.explanation}</em>
          </p>
        </div>
      )}
    </section>
  );
}
