// import Config from 'react-native-config';

// if (!Config.API_KEY) {
//   throw new Error('API_KEY is missing in .env');
// }

const Config = {
  API_KEY: '',
  BASE_URL: 'https://api.pexels.com/v1',
};

const headers = {
  Authorization: Config.API_KEY,
};

export const fetchTrendingWallpapers = async (page: number) => {
  try {
    const res = await fetch(
      `${Config.BASE_URL}/curated?page=${page}&per_page=20`,
      {
        headers,
      },
    );
    const data = await res.json();
    return data;
  } catch (error: any) {
    throw new Error(error);
  }
};

export const fetchCategoryWallpapers = async (
  query: string,
  pageParam: number,
) => {
  try {
    const res = await fetch(
      `${Config.BASE_URL}/search?query=${query}&page=${pageParam}&per_page=20`,
      { headers },
    );
    const data = await res.json();
    return data;
  } catch (error: any) {
    throw new Error(error);
  }
};
