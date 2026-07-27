import { QueryKey, useInfiniteQuery } from '@tanstack/react-query';
import { PexelsPhoto, PexelsResponse } from '../utils/types';

type UseWallpaperFeedOptions = {
  queryKey: QueryKey;
  fetchPage: (page: number) => Promise<PexelsResponse>;
  enabled?: boolean;
  staleTime?: number;
};

const getNextPage = (nextPageUrl?: string) => {
  if (!nextPageUrl) {
    return undefined;
  }

  const page = Number(new URL(nextPageUrl).searchParams.get('page'));
  return Number.isInteger(page) && page > 0 ? page : undefined;
};

const getUniqueWallpapers = (pages: PexelsResponse[]): PexelsPhoto[] =>
  Array.from(
    new Map(
      pages.flatMap(page => page.photos).map(photo => [photo.id, photo]),
    ).values(),
  );

export const useWallpaperFeed = ({
  queryKey,
  fetchPage,
  enabled = true,
  staleTime,
}: UseWallpaperFeedOptions) => {
  const query = useInfiniteQuery({
    queryKey,
    queryFn: ({ pageParam }) => fetchPage(pageParam),
    initialPageParam: 1,
    getNextPageParam: lastPage => getNextPage(lastPage.next_page),
    enabled,
    staleTime,
  });

  return {
    ...query,
    wallpapers: query.data ? getUniqueWallpapers(query.data.pages) : [],
  };
};
