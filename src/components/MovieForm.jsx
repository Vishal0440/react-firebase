import { useState } from "react";
import { auth } from "../config/firebase";

export const MovieForm = ({ onAddMovie }) => {
  const [title, setTitle] = useState("");
  const [releaseDate, setReleaseDate] = useState("");
  const [receivedAnOscar, setReceivedAnOscar] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!title || !releaseDate) {
      return;
    }

    await onAddMovie({
      title,
      releaseDate,
      receivedAnOscar,
      userId: auth?.currentUser?.uid,
    });

    setTitle("");
    setReleaseDate("");
    setReceivedAnOscar(false);
  };

  return (
    <section className="mb-10 rounded-2xl border border-slate-800 bg-slate-900 p-6 shadow-xl">
      <div className="mb-6">
        <h2 className="text-xl font-semibold">Add Movie</h2>

        <p className="mt-1 text-sm text-slate-400">
          Enter the movie details below.
        </p>
      </div>

      <form onSubmit={handleSubmit}>
        <div className="grid gap-5 md:grid-cols-2">
          <div className="md:col-span-2">
            <label
              htmlFor="movie-title"
              className="mb-2 block text-sm font-medium text-slate-300"
            >
              Movie Title
            </label>

            <input
              id="movie-title"
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Enter movie title"
              className="w-full rounded-xl border border-slate-700 bg-slate-800 px-4 py-3 text-white outline-none placeholder:text-slate-500 focus:border-indigo-500"
            />
          </div>

          <div>
            <label
              htmlFor="release-date"
              className="mb-2 block text-sm font-medium text-slate-300"
            >
              Release Year
            </label>

            <input
              id="release-date"
              type="number"
              value={releaseDate}
              onChange={(e) => setReleaseDate(e.target.value)}
              placeholder="2026"
              className="w-full rounded-xl border border-slate-700 bg-slate-800 px-4 py-3 text-white outline-none placeholder:text-slate-500 focus:border-indigo-500"
            />
          </div>

          <div className="flex items-center justify-between rounded-xl border border-slate-700 bg-slate-800 px-4 py-3">
            <div>
              <p className="text-sm font-medium text-slate-200">
                Received an Oscar
              </p>

              <p className="text-xs text-slate-500">
                Mark if the movie won an Oscar
              </p>
            </div>

            <input
              type="checkbox"
              checked={receivedAnOscar}
              onChange={(e) => setReceivedAnOscar(e.target.checked)}
              className="h-5 w-5 accent-indigo-500"
            />
          </div>
        </div>

        <button
          type="submit"
          className="mt-6 w-full rounded-xl bg-indigo-600 px-5 py-3 font-semibold hover:bg-indigo-500"
        >
          + Add Movie
        </button>
      </form>
    </section>
  );
};
