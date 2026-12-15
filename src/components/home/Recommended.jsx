import RecommendedCarousel from "./RecommendedCarousel";
import { fetchData } from "@/utils/fetch-data";

const Recommended = async () => {
  // Get movie to use as the recommendation reference
  const trendingData = await fetchData("/trending/movie/week");
  const movieId = trendingData.results?.[0]?.id;

  if (!movieId) return null;

  // Fetch recommendations for that movie
  const data = await fetchData(`/movie/${movieId}/recommendations`);

  const movies = data.results.filter((movie) => movie.poster_path).slice(0, 10);

  return <RecommendedCarousel movies={movies} />;
};

export default Recommended;
