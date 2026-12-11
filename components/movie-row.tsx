"use client";
import { MovieCard } from "./movie-card";
import type { MovieModel } from "@/lib/generated/prisma/models";

export function MovieRow({
  title,
  movies,
}: {
  title: string;
  movies: MovieModel[];
}) {
  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between px-4 md:px-8">
        <h2 className="text-xl font-bold text-white">{title}</h2>
      </div>

      <div className="relative">
        <div className="flex space-x-4 overflow-x-scroll scrollbar-hide px-4 md:px-8 py-2">
          {movies.map((movie: MovieModel) => (
            <div key={movie.id} className="flex-none">
              <MovieCard movie={movie} />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
