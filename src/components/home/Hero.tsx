import { fetchData } from "@/utils/fetch-data";
import React from "react";
import HeroCarousel from "./HeroCarousel";

const Hero = async () => {
  const data = await fetchData("/movie/popular");
  if (!data?.results?.length) {
    return <p>No movies found.</p>;
  }

  const movies = data.results
    .filter((movie: any) => movie.backdrop_path)
    .slice(0, 5);
  if (!movies.length) {
    return <p>No featured movies available.</p>;
  }
  return <HeroCarousel movies={movies} />;
};

export default Hero;
