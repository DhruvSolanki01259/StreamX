"use client";

import Image from "next/image";
import { useCallback } from "react";
import useEmblaCarousel from "embla-carousel-react";
import { ChevronLeft, ChevronRight, Star } from "lucide-react";

interface Movie {
  id: number;
  title: string;
  poster_path: string;
  vote_average: number;
  release_date?: string;
  first_air_date?: string;
  media_type?: string;
}

interface TrendingCarouselProps {
  movies: Movie[];
}

const IMAGE_BASE_URL = process.env.NEXT_PUBLIC_TMDB_IMAGE_BASE_URL;

const TrendingCarousel = ({ movies }: TrendingCarouselProps) => {
  const [emblaRef, emblaApi] = useEmblaCarousel({
    align: "start",
    containScroll: "trimSnaps",
    dragFree: true,
  });

  const scrollPrev = useCallback(() => {
    emblaApi?.scrollPrev();
  }, [emblaApi]);

  const scrollNext = useCallback(() => {
    emblaApi?.scrollNext();
  }, [emblaApi]);

  return (
    <section className="w-full space-y-4 py-6">
      {/* Section Header */}
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-bold text-white md:text-2xl">
          Trending Now
        </h2>

        {/* Navigation Buttons */}
        <div className="flex items-center gap-2">
          <button
            onClick={scrollPrev}
            aria-label="Previous movies"
            className="rounded-full bg-white/10 p-2 text-white transition hover:bg-white/20"
          >
            <ChevronLeft size={20} />
          </button>

          <button
            onClick={scrollNext}
            aria-label="Next movies"
            className="rounded-full bg-white/10 p-2 text-white transition hover:bg-white/20"
          >
            <ChevronRight size={20} />
          </button>
        </div>
      </div>

      {/* Embla Carousel */}
      <div className="overflow-hidden" ref={emblaRef}>
        <div className="-ml-4 flex touch-pan-y">
          {movies.map((movie, index) => {
            const releaseDate = movie.release_date || movie.first_air_date;

            const releaseYear = releaseDate ? releaseDate.slice(0, 4) : "N/A";

            return (
              <div
                key={movie.id}
                className="min-w-0 flex-[0_0_44%] pl-4 sm:flex-[0_0_28%] md:flex-[0_0_21%] lg:flex-[0_0_17%] xl:flex-[0_0_16%]"
              >
                {/* Movie Card */}
                <div className="group relative">
                  {/* Poster */}
                  <div className="relative aspect-2/3 w-full overflow-hidden rounded-lg bg-zinc-900">
                    <Image
                      src={`${IMAGE_BASE_URL}/w500${movie.poster_path}`}
                      alt={movie.title}
                      fill
                      sizes="(max-width: 640px) 44vw, (max-width: 1024px) 21vw, 16vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />

                    {/* Top 10 Badge */}
                    {index < 10 && (
                      <div className="absolute left-2 top-2 rounded-md bg-rose-600 px-2 py-1 text-[10px] font-bold uppercase tracking-wide text-white shadow-lg">
                        Top 10
                      </div>
                    )}
                  </div>

                  {/* Movie Information */}
                  <div className="mt-2 space-y-1">
                    <h3 className="truncate text-sm font-semibold text-white">
                      {movie.title}
                    </h3>

                    <div className="flex items-center gap-2 text-xs text-gray-400">
                      {/* Rating */}
                      <span className="flex items-center gap-1 text-white">
                        <Star
                          size={12}
                          fill="#f59e0b"
                          className="text-amber-500"
                        />

                        {movie.vote_average.toFixed(1)}
                      </span>

                      <span>•</span>

                      {/* Release Year */}
                      <span>{releaseYear}</span>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default TrendingCarousel;
