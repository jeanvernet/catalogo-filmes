import { Link } from "react-router-dom";

import "../styles/MovieCard.css";

function MovieCard({ movie }) {
  const imageUrl = `https://image.tmdb.org/t/p/w500${movie.poster_path}`;

  return (
    <Link to={`/movie/${movie.id}`} className="movie-link">
      <div className="movie-card">
        <img src={imageUrl} alt={movie.title} />

        <div className="movie-info">
          <h2>{movie.title}</h2>

          <p>⭐ {movie.vote_average.toFixed(1)}</p>

          <p>{movie.release_date}</p>
        </div>
      </div>
    </Link>
  );
}

export default MovieCard;