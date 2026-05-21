import MovieCard from "./MovieCard";

const MovieList = ({ movies }) => {
  return (
    <div className="mt-10 grid grid-cols-2 md:grid-cols-3 gap-4">
      {movies.map((movie) => (
        <MovieCard key={movie.imdbID} movie={movie} />
      ))}
    </div>
  );
};

export default MovieList;
