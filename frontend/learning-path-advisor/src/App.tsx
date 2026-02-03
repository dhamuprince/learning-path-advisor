import { useState, useEffect } from 'react';
import { useResources } from './hooks/useResources';
import { useDebounce } from './hooks/useDebounce';
import { ResourceFilters, type ResourceFiltersValue } from './components/ResourceFilters';
import { ResourceList } from './components/ResourceList';
import { syncFiltersToUrl } from './utils/querySync';
import type { LearningResource } from './models/LearningResource';
import { ResourceDetail } from './components/ResourceDetail';
import { Modal } from './components/Modal';
import { AiAdvisorPanel } from './components/AiAdvisorPanel';

export default function App() {
  const [filters, setFilters] = useState<ResourceFiltersValue>({
    q: '',
    resourceType: '',
    difficulty: '',
    tag: '',
  });

  const [selected, setSelected] = useState<LearningResource | null>(null);

const handleSelectById = (id: string) => {
  const found = items.find(r => r.id === id);
  if (found) setSelected(found);
};

  const debouncedQ = useDebounce(filters.q, 500);

  useEffect(() => {
    syncFiltersToUrl(filters);
  }, [filters]);

  const { items, loading, error } = useResources({
    ...filters,
    q: debouncedQ,
  });


  return (
    <div>
      <h1>Learning Resources</h1>

      <AiAdvisorPanel onSelectResource={handleSelectById} />

      <ResourceFilters value={filters} onChange={setFilters} />

      {loading && <p>Loading resources...</p>}
      {!loading && !error && items.length === 0 && (
        <p>No resources found</p>
      )}

      {error && <p className="error">{error}</p>}

       {!loading && items.length > 0 && (
          <ResourceList items={items} onSelect={setSelected} />
       )}
      {selected && (
        <Modal onClose={() => setSelected(null)}>
          <ResourceDetail
            resource={selected}
            onClose={() => setSelected(null)}
          />
        </Modal>
      )}
    </div>
  );
}
