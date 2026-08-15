import { MovieCard } from "./MovieCard";

export const MovieList = ({ movies, onDeleteMovie, onEditMovie }) => {
  return (
    <section>
      <div className="mb-5 flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold">Movies</h2>

          <p className="text-sm text-slate-400">Your movie collection</p>
        </div>

        <span className="rounded-full bg-slate-800 px-3 py-1 text-sm text-slate-300">
          {movies.length} Movies
        </span>
      </div>

      {movies.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-slate-700 bg-slate-900 p-10 text-center">
          <p className="text-slate-400">No movies added yet.</p>
        </div>
      ) : (
        <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {movies.map((movie) => (
            <MovieCard
              key={movie.id}
              movie={movie}
              onDeleteMovie={onDeleteMovie}
              onEditMovie={onEditMovie}
            />
          ))}
        </ul>
      )}
    </section>
  );
};
