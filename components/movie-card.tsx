"use client";

import { Image } from "@imagekit/next";
import { MovieDialog } from "./movie-dialog";
import type { MovieModel } from "@/lib/generated/prisma/models";

export function MovieCard({ movie }: { movie: MovieModel }) {
  return (
    <MovieDialog movie={movie}>
      <div className="relative h-48 min-w-50 md:h-56 md:min-w-75">
        <Image
          urlEndpoint="https://ik.imagekit.io/1kavc6xkz9"
          src={movie.thumbnailUrl || ""}
          alt={movie.movieName}
          width={300}
          height={200}
          loading="lazy"
          className="object-cover rounded-lg"
        />
      </div>
    </MovieDialog>
  );
}
