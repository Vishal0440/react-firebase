import { useEffect, useState } from "react";
import {
  collection,
  getDocs,
  addDoc,
  deleteDoc,
  doc,
  updateDoc,
} from "firebase/firestore";
import { toast } from "sonner";
import { db } from "./config/firebase";
import { Auth } from "./components/Auth";
import { MovieForm } from "./components/MovieForm";
import { MovieList } from "./components/MoviesList";

function App() {
  const [movies, setMovies] = useState([]);

  const moviesCollectionRef = collection(db, "movies");

  const getMoviesList = async () => {
    try {
      const data = await getDocs(moviesCollectionRef);

      const moviesData = data.docs.map((doc) => ({
        ...doc.data(),
        id: doc.id,
      }));

      setMovies(moviesData);
      console.log("Movies data:", moviesData);
    } catch (error) {
      console.error("Error fetching movies:", error);
    }
  };

  // delete movies
  const deleteMovie = async (movieId) => {
    try {
      await deleteDoc(doc(db, "movies", movieId));
      toast.success("Movie deleted successfully!");
      console.log("Movie deleted successfully:", movieId);
      // Reload movies after deletion
      await getMoviesList();
    } catch (error) {
      toast.error("Failed to delete movie.");
      console.error("Error deleting movie:", error);
    }
  };

  // edit movies
  const editMovie = async (movieId, updatedMovie) => {
    try {
      const movieRef = doc(db, "movies", movieId);
      await updateDoc(movieRef, updatedMovie);

      toast.success("Movie updated successfully!");
      console.log("Movie updated successfully:", movieId);

      await getMoviesList();
    } catch (error) {
      toast.error("Failed to update movie.");
      console.error("Error updating movie:", error);
    }
  };

  useEffect(() => {
    getMoviesList();
  }, []);

  const addMovie = async (movieData) => {
    try {
      await addDoc(moviesCollectionRef, movieData);
      toast.success("Movie added successfully!");
      // Reload movies after adding
      await getMoviesList();
    } catch (error) {
      toast.error("Failed to add movie.");
      console.error("Error adding movie:", error);
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 px-6 py-10 text-white">
      <div className="mx-auto max-w-5xl">
        <div className="mb-10">
          <p className="mb-2 text-sm font-medium uppercase tracking-wider text-indigo-400">
            Firebase Course
          </p>

          <h1 className="text-4xl font-bold tracking-tight">
            Authentication and Firestore with React
          </h1>

          <p className="mt-2 text-slate-400">
            Add and manage your favorite movies.
          </p>
        </div>

        <div className="mb-8 rounded-2xl border border-slate-800 bg-slate-900 p-6 shadow-xl">
          <h2 className="mb-4 text-xl font-semibold">Authentication</h2>

          <Auth />
        </div>

        <MovieForm onAddMovie={addMovie} />

        <MovieList
          movies={movies}
          onDeleteMovie={deleteMovie}
          onEditMovie={editMovie}
        />
      </div>
    </div>
  );
}

export default App;
