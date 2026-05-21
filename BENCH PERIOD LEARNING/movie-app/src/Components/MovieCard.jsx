import { useNavigate } from "react-router-dom";

const MovieCard = ({ movie }) => {
  const navigate = useNavigate();

  return (
    <div className="bg-gray-800 p-3 rounded-lg hover:scale-105 transition duration-300 shadow-lg">
      <img
        src={
          movie.Poster !== "N/A"
            ? movie.Poster
            : "https://via.placeholder.com/300x400?text=No+Image"
        }
        alt={movie.Title}
        className="w-full h-60 object-cover rounded"
      />

      <h2 className="mt-2 text-lg font-semibold">{movie.Title}</h2>

      <p className="text-sm text-gray-400">{movie.Year}</p>
      <div
        onClick={() => navigate(`/movie/${movie.imdbID}`)}
        className="cursor-pointer"
      ></div>
    </div>
  );
};

export default MovieCard;
