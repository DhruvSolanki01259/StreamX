import PopularCarousel from "./PopularCorousel";
import { fetchData } from "@/utils/fetch-data";

const Popular = async () => {
  const data = await fetchData("/movie/popular");

  if (!data?.results?.length) {
    return <p>No trending movies found.</p>;
  }

  const movies = data.results
    .filter((movie: any) => movie.poster_path)
    .slice(0, 10);

  if (!movies.length) {
    return <p>No trending movies available.</p>;
  }

  return <PopularCarousel movies={movies} />;
};

export default Popular;
