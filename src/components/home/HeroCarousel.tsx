"use client";

import Image from "next/image";
import { useCallback, useEffect, useMemo, useState } from "react";
import useEmblaCarousel from "embla-carousel-react";
import Autoplay from "embla-carousel-autoplay";
import { Play, Plus, Check, Star } from "lucide-react";

interface Movie {
  id: number;
  title: string;
  overview: string;
  backdrop_path: string;
  poster_path: string | null;
  vote_average: number;
  release_date: string;
}

interface HeroCarouselProps {
  movies: Movie[];
}

const IMAGE_BASE_URL = process.env.NEXT_PUBLIC_TMDB_IMAGE_BASE_URL;

const HeroCarousel = ({ movies }: HeroCarouselProps) => {
  const [savedMovies, setSavedMovies] = useState<number[]>([]);
  const [selectedIndex, setSelectedIndex] = useState(0);

  const autoplay = useMemo(
    () =>
      Autoplay({
        delay: 5000,
        stopOnInteraction: false,
      }),
    [],
  );

  const [emblaRef, emblaApi] = useEmblaCarousel(
    {
      loop: true,
      align: "start",
    },
    [autoplay],
  );

  const scrollTo = useCallback(
    (index: number) => {
      emblaApi?.scrollTo(index);
    },
    [emblaApi],
  );

  useEffect(() => {
    if (!emblaApi) return;

    const onSelect = () => {
      setSelectedIndex(emblaApi.selectedScrollSnap());
    };

    emblaApi.on("select", onSelect);
    onSelect();

    return () => {
      emblaApi.off("select", onSelect);
    };
  }, [emblaApi]);

  const toggleMyList = (movieId: number) => {
    setSavedMovies((prev) =>
      prev.includes(movieId)
        ? prev.filter((id) => id !== movieId)
        : [...prev, movieId],
    );
  };

  return (
    <section className="relative w-full overflow-hidden bg-[#08090c]">
      {/* Embla Viewport */}
      <div className="overflow-hidden" ref={emblaRef}>
        {/* Embla Container */}
        <div className="flex">
          {movies.map((movie, index) => {
            const isSaved = savedMovies.includes(movie.id);

            const releaseYear = movie.release_date
              ? movie.release_date.slice(0, 4)
              : "N/A";

            return (
              <div
                key={movie.id}
                className="relative h-107.5 min-w-0 flex-[0_0_100%] md:h-137.5 rounded-[20px] "
              >
                {/* Backdrop Image */}
                <Image
                  src={`${IMAGE_BASE_URL}/w1280${movie.backdrop_path}`}
                  alt={`${movie.title} backdrop`}
                  fill
                  priority={index === 0}
                  sizes="100vw"
                  className="object-cover object-center rounded-[20px] "
                />

                {/* Gradient Overlay */}
                <div className="absolute inset-0 bg-linear-to-r from-[#08090c] via-[#08090c]/80 to-transparent" />

                <div className="absolute inset-0 bg-linear-to-t from-[#08090c]/80 via-transparent to-[#08090c]/10" />

                {/* Movie Information */}
                <div className="absolute inset-0 flex items-center">
                  <div className="w-full max-w-2xl px-6 pb-8 pt-12 md:px-12 lg:px-16">
                    {/* Featured Label */}
                    <p className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-rose-500">
                      Featured Movie
                    </p>

                    {/* Movie Title */}
                    <h1 className="mb-4 text-4xl font-extrabold uppercase leading-tight tracking-tight text-white md:text-6xl">
                      {movie.title}
                    </h1>

                    {/* Movie Metadata */}
                    <div className="mb-4 flex flex-wrap items-center gap-3 text-sm text-gray-300">
                      <span className="flex items-center gap-1 font-semibold text-white">
                        <Star
                          size={15}
                          fill="#fbbf24"
                          className="text-amber-400"
                        />
                        {movie.vote_average.toFixed(1)}/10
                      </span>

                      <span className="text-gray-500">•</span>

                      <span>{releaseYear}</span>

                      <span className="rounded bg-white/10 px-2 py-1 text-xs font-semibold text-white">
                        HD
                      </span>
                    </div>

                    {/* Movie Overview */}
                    <p className="mb-6 line-clamp-3 max-w-xl text-sm leading-relaxed text-gray-300 md:text-base">
                      {movie.overview}
                    </p>

                    {/* Action Buttons */}
                    <div className="flex flex-wrap items-center gap-3">
                      {/* Play Button */}
                      <button
                        type="button"
                        className="flex items-center gap-2 rounded-md bg-rose-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-rose-700"
                      >
                        <Play size={17} fill="currentColor" />
                        Play
                      </button>

                      {/* My List Button */}
                      <button
                        type="button"
                        onClick={() => toggleMyList(movie.id)}
                        className="flex items-center gap-2 rounded-md bg-white/10 px-6 py-3 text-sm font-semibold text-white backdrop-blur-sm transition hover:bg-white/20"
                      >
                        {isSaved ? <Check size={17} /> : <Plus size={17} />}

                        {isSaved ? "Added to My List" : "Add to My List"}
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Carousel Indicators */}
      <div className="absolute bottom-6 right-6 z-20 flex items-center gap-2 md:bottom-8 md:right-10">
        {movies.map((movie, index) => (
          <button
            key={movie.id}
            type="button"
            onClick={() => scrollTo(index)}
            aria-label={`Go to slide ${index + 1}`}
            aria-current={selectedIndex === index ? "true" : undefined}
            className={`h-1.5 rounded-full transition-all duration-300 ${
              selectedIndex === index
                ? "w-7 bg-rose-600"
                : "w-3 bg-white/30 hover:bg-white/70"
            }`}
          />
        ))}
      </div>
    </section>
  );
};

export default HeroCarousel;
