import type { ResourceFiltersValue } from '../components/ResourceFilters';

export function filtersFromUrl(): ResourceFiltersValue {
  const params = new URLSearchParams(window.location.search);

  return {
    q: params.get('q') ?? '',
    resourceType: (params.get('resourceType') ?? '') as ResourceFiltersValue['resourceType'],
    difficulty: (params.get('difficulty') ?? '') as ResourceFiltersValue['difficulty'],
    tag: params.get('tag') ?? '',
  };
}

export function syncFiltersToUrl(filters: ResourceFiltersValue) {
  const params = new URLSearchParams();

  if (filters.q) params.set('q', filters.q);
  if (filters.resourceType) params.set('resourceType', filters.resourceType);
  if (filters.difficulty) params.set('difficulty', filters.difficulty);
  if (filters.tag) params.set('tag', filters.tag);

  const newUrl = `${window.location.pathname}?${params.toString()}`;
  window.history.replaceState({}, '', newUrl);
}
