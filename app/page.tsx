import { prisma } from "@/lib/prisma";
import Header from "@/components/navbar/header";
import MovieBanner from "@/components/banner/movie-banner";

export default async function Home() {
  const featuredMovie = await prisma.movie.findFirst({
    where: {
      category: "trailer",
    },
    orderBy: {
      createdAt: "desc",
    },
  });
  return (
    <div className="min-h-screen bg-black text-white">
      <Header />
      <main className="space-y-12 pb-20">
        {featuredMovie && (
          <MovieBanner
            id={featuredMovie.id}
            movieName={featuredMovie.movieName}
            description={featuredMovie.description || ""}
            videoUrl={featuredMovie.videoUrl}
          />
        )}
      </main>
    </div>
  );
}
