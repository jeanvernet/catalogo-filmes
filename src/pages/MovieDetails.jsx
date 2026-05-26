import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";

import "../styles/MovieDetails.css";

const API_KEY = "8f996dc770d65ecceb5639905fcd0044";

function MovieDetails() {
  const { id } = useParams();

  const [movie, setMovie] = useState(null);

  useEffect(() => {
    const fetchMovie = async () => {
      const response = await fetch(
        `https://api.themoviedb.org/3/movie/${id}?api_key=${API_KEY}&language=pt-BR`
      );

      const data = await response.json();

      setMovie(data);
    };

    fetchMovie();
  }, [id]);

  if (!movie) {
    return <h1>Carregando...</h1>;
  }

  return (
    <div className="details-container">

      <Link to="/" className="back-button">
        ← Voltar
      </Link>

      <img
        src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
        alt={movie.title}
      />

      <div className="details-info">

        <h1>{movie.title}</h1>

        <p>
          <strong>Nota:</strong> ⭐ {movie.vote_average.toFixed(1)}
        </p>

        <p>
          <strong>Lançamento:</strong> {movie.release_date}
        </p>

        <p>
          <strong>Sinopse:</strong>
        </p>

        <p>{movie.overview}</p>

      </div>
    </div>
  );
}

export default MovieDetails;