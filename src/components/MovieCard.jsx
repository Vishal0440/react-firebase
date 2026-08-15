import { useState } from "react";
import { toast } from "sonner";

export const MovieCard = ({ movie, onDeleteMovie, onEditMovie }) => {
  const [isEditing, setIsEditing] = useState(false);

  const [title, setTitle] = useState(movie.title);
  const [releaseDate, setReleaseDate] = useState(movie.releaseDate);
  const [receivedAnOscar, setReceivedAnOscar] = useState(movie.receivedAnOscar);

  const handleUpdate = async () => {
    try {
      await onEditMovie(movie.id, {
        title,
        releaseDate,
        receivedAnOscar,
      });

      setIsEditing(false);
      toast.success("Movie updated successfully!");
    } catch (error) {
      toast.error("Failed to update movie.");
      console.error("Update failed:", error);
    }
  };

  return (
    <li className="group rounded-2xl border border-slate-800 bg-slate-900 p-5 shadow-lg transition hover:-translate-y-1 hover:border-slate-700">
      {isEditing ? (
        /* EDIT MODE */
        <div className="space-y-4">
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="w-full rounded-lg border border-slate-700 bg-slate-800 px-3 py-2 text-white outline-none focus:border-indigo-500"
            placeholder="Movie title"
          />

          <input
            type="number"
            value={releaseDate}
            onChange={(e) => setReleaseDate(e.target.value)}
            className="w-full rounded-lg border border-slate-700 bg-slate-800 px-3 py-2 text-white outline-none focus:border-indigo-500"
            placeholder="Release year"
          />

          <label className="flex items-center gap-2 text-sm text-slate-300">
            <input
              type="checkbox"
              checked={receivedAnOscar}
              onChange={(e) => setReceivedAnOscar(e.target.checked)}
              className="h-4 w-4"
            />
            Received an Oscar
          </label>

          <div className="flex gap-2">
            <button
              onClick={handleUpdate}
              className="rounded-lg bg-green-600 px-4 py-2 text-sm font-semibold text-white hover:bg-green-500"
            >
              Save
            </button>

            <button
              onClick={() => setIsEditing(false)}
              className="rounded-lg bg-slate-700 px-4 py-2 text-sm font-semibold text-white hover:bg-slate-600"
            >
              Cancel
            </button>
          </div>
        </div>
      ) : (
        /* VIEW MODE */
        <>
          <div className="mb-4 flex items-start justify-between gap-3">
            <span className="rounded-full bg-slate-800 px-3 py-1 text-xs text-slate-400">
              {movie.releaseDate}
            </span>

            <span
              className={`rounded-full px-3 py-1 text-xs font-semibold ${
                movie.receivedAnOscar
                  ? "bg-green-500/10 text-green-400"
                  : "bg-red-500/10 text-red-400"
              }`}
            >
              {movie.receivedAnOscar ? "Oscar Winner" : "No Oscar"}
            </span>
          </div>

          <h3 className="text-xl font-bold text-white capitalize">
            {movie.title}
          </h3>

          <p className="mt-2 text-sm text-slate-500">
            Release Date: {movie.releaseDate}
          </p>

          <div
            className={`mt-5 h-1 w-12 rounded-full ${
              movie.receivedAnOscar ? "bg-green-500" : "bg-red-500"
            }`}
          />

          <div className="mt-5 flex gap-2">
            <button
              onClick={() => setIsEditing(true)}
              className="rounded-lg bg-indigo-600 px-4 py-2 text-sm font-semibold text-white hover:bg-indigo-500"
            >
              Edit
            </button>

            <button
              onClick={() => onDeleteMovie(movie.id)}
              className="rounded-lg bg-red-600 px-4 py-2 text-sm font-semibold text-white hover:bg-red-500"
            >
              Delete
            </button>
          </div>
        </>
      )}
    </li>
  );
};
