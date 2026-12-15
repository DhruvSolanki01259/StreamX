import TrendingCarousel from "./TrendingCarousel";
import { fetchData } from "@/utils/fetch-data";

const Trending = async () => {
  const data = await fetchData("/trending/movie/day");

  if (!data?.results?.length) {
    return <p>No trending movies found.</p>;
  }

  const movies = data.results
    .filter((movie: any) => movie.poster_path)
    .slice(0, 10);

  if (!movies.length) {
    return <p>No trending movies available.</p>;
  }

  return <TrendingCarousel movies={movies} />;
};

export default Trending;
