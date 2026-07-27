import { API_KEY, BASE_URL } from '@env';
import { PexelsResponse } from '../utils/types';

const headers = {
  Authorization: API_KEY,
};

const PAGE_SIZE = 20;

class PexelsApiError extends Error {
  constructor(status: number, statusText: string) {
    super(`Pexels request failed (${status}): ${statusText}`);
    this.name = 'PexelsApiError';
  }
}

const fetchPexels = async (path: string): Promise<PexelsResponse> => {
  const response = await fetch(`${BASE_URL}${path}`, { headers });

  if (!response.ok) {
    throw new PexelsApiError(response.status, response.statusText);
  }

  return response.json() as Promise<PexelsResponse>;
};

const getPaginationQuery = (page: number) =>
  `page=${page}&per_page=${PAGE_SIZE}`;

export const fetchTrendingWallpapers = (page: number) =>
  fetchPexels(`/curated?${getPaginationQuery(page)}`);

export const fetchCategoryWallpapers = (
  query: string,
  page: number,
) =>
  fetchPexels(
    `/search?query=${encodeURIComponent(query)}&${getPaginationQuery(page)}`,
  );
