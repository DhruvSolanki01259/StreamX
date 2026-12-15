const BaseUrl = process.env.TMDB_BASE_URL;
const ApiKeyAccessToken = process.env.TMDB_API_ACCESS_TOKEN;

export const fetchData = async (endpoint: string) => {
  const response = await fetch(`${BaseUrl}${endpoint}`, {
    headers: {
      Authorization: `Bearer ${ApiKeyAccessToken}`,
      accept: "application/json",
    },
    next: {
      revalidate: 3600,
    },
  });

  if (!response) throw new Error("Failed to fetch data from TMDB API.");

  return response.json();
};
