import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";

import {
  addFavorite,
  deleteFavorite,
  fetchFavorites,
  fetchMovieById,
} from "../services/api";

import "../styles/MovieDetails.css";

function MovieDetails() {
  const { id } = useParams();

  const [movie, setMovie] = useState(null);
  const [isFavorite, setIsFavorite] = useState(false);
  const [loading, setLoading] = useState(true);
  const [favoriteLoading, setFavoriteLoading] =
    useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    const loadMovie = async () => {
      try {
        setLoading(true);
        setError("");

        const [movieData, favoritesData] =
          await Promise.all([
            fetchMovieById(id),
            fetchFavorites(),
          ]);

        setMovie(movieData);

        const movieIsFavorite = favoritesData.some(
          (favorite) =>
            Number(favorite.movie_id) === Number(id)
        );

        setIsFavorite(movieIsFavorite);
      } catch (error) {
        console.error(error);
        setError(
          "Não foi possível carregar os dados do filme."
        );
      } finally {
        setLoading(false);
      }
    };

    loadMovie();
  }, [id]);

  const handleFavorite = async () => {
    if (!movie || favoriteLoading) {
      return;
    }

    try {
      setFavoriteLoading(true);
      setError("");

      if (isFavorite) {
        await deleteFavorite(movie.id);
        setIsFavorite(false);
      } else {
        await addFavorite(movie);
        setIsFavorite(true);
      }
    } catch (error) {
      console.error(error);

      setError(
        error.message ||
          "Não foi possível atualizar os favoritos."
      );
    } finally {
      setFavoriteLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="details-message">
        <h1>Carregando...</h1>
      </div>
    );
  }

  if (error && !movie) {
    return (
      <div className="details-message">
        <h1>{error}</h1>

        <Link to="/" className="back-button">
          ← Voltar
        </Link>
      </div>
    );
  }

  const imageUrl = movie.poster_path
    ? `https://image.tmdb.org/t/p/w500${movie.poster_path}`
    : "https://placehold.co/500x750?text=Sem+imagem";

  const voteAverage = Number(
    movie.vote_average || 0
  ).toFixed(1);

  return (
    <div className="details-container">
      <Link to="/" className="back-button">
        ← Voltar
      </Link>

      <img src={imageUrl} alt={movie.title} />

      <div className="details-info">
        <h1>{movie.title}</h1>

        <p>
          <strong>Nota:</strong> ⭐ {voteAverage}
        </p>

        <p>
          <strong>Lançamento:</strong>{" "}
          {movie.release_date || "Não informado"}
        </p>

        <p>
          <strong>Sinopse:</strong>
        </p>

        <p>
          {movie.overview ||
            "Este filme não possui uma sinopse cadastrada."}
        </p>

        <button
          type="button"
          className="favorite-button"
          onClick={handleFavorite}
          disabled={favoriteLoading}
        >
          {favoriteLoading
            ? "Aguarde..."
            : isFavorite
              ? "Remover dos favoritos"
              : "Adicionar aos favoritos"}
        </button>

        {error && (
          <p className="details-error">{error}</p>
        )}
      </div>
    </div>
  );
}

export default MovieDetails;