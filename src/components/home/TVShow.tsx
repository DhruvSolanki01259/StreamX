import { fetchData } from "@/utils/fetch-data";
import TVShowCarousel from "./TVShowCarousel";

const TVShow = async () => {
  const data = await fetchData("/tv/popular");

  if (!data?.results?.length) {
    return <p>No trending movies found.</p>;
  }

  const movies = data.results
    .filter((movie: any) => movie.poster_path)
    .slice(0, 10);

  if (!movies.length) {
    return <p>No trending movies available.</p>;
  }

  return <TVShowCarousel movies={movies} />;
};

export default TVShow;
