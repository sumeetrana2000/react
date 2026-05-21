import { useState, useEffect } from "react";
import SearchBar from "./Components/SearchBar";
import MovieList from "./Components/MovieList";


function App() {
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [query, setQuery] = useState("");
  const [total, setTotal] = useState(0);
  const [page, setPage] = useState(1);

  const fetchMovies = async () => {
    if (!query) return;

    try {
      setMovies([]);
      setLoading(true);
      setError("");

      const res = await fetch(
        `https://www.omdbapi.com/?apikey=dce8b74d&s=${query}&page=${page}`,
      );

      const data = await res.json();

      if (data.Response === "True") {
        setMovies(data.Search || []);
        setTotal(Number(data.totalResults));
      } else {
        setMovies([]);
        setError("No movies found");
      }
    } catch (err) {
      setError("Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (!query) return;
    const timer = setTimeout(() => {
      fetchMovies();
    }, 500);

    return () => clearTimeout(timer);
  }, [query, page]);

  useEffect(() => {
    setPage(1);
  }, [query]);

  console.log("Page:", page);

  return (
    <div className="min-h-screen bg-gradient-to-b from-black to-gray-700 flex flex-col items-center pt-20 text-white">
      <h1 className="text-4xl font-bold mb-8">🎬 Movie Search</h1>
      <SearchBar query={query} setQuery={setQuery} onSearch={fetchMovies} />
      {loading && (
        <div className="mt-6 w-8 h-8 border-4 border-red-500 border-t-transparent rounded-full animate-spin"></div>
      )}
      {error && <p className="text-red-500 text-lg mt-4">{error}</p>}

      {query && !loading && movies.length === 0 && !error && (
        <p className="text-gray-400 mt-6">No movies found</p>
      )}
      <MovieList movies={movies} />
      <div className="flex gap-4 mt-6">
        <button
          onClick={() => setPage(page - 1)}
          disabled={page === 1}
          className="bg-gray-700 px-4 py-2 rounded disabled:opacity-50"
        >
          Prev
        </button>

        <span className="text-white">Page {page}</span>

        <button
          onClick={() => setPage(page + 1)}
          className="bg-red-600 px-4 py-2 rounded"
          disabled={page >= Math.ceil(total / 10)}
        >
          Next
        </button>
      </div>
      {total > 0 && <p className="mt-4 text-gray-400">Found {total} results</p>}
    </div>
  );
}

export default App;
