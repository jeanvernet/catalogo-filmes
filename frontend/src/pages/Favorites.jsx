import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

import {
  deleteFavorite,
  fetchFavorites,
} from "../services/api";

import "../styles/Favorites.css";

function Favorites() {
  const [favorites, setFavorites] = useState([]);
  const [loading, setLoading] = useState(true);
  const [removingId, setRemovingId] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    loadFavorites();
  }, []);

  const loadFavorites = async () => {
    try {
      setLoading(true);
      setError("");

      const data = await fetchFavorites();

      setFavorites(data);
    } catch (err) {
      console.error(err);
      setError("Não foi possível carregar os favoritos.");
    } finally {
      setLoading(false);
    }
  };

  const handleRemoveFavorite = async (movieId) => {
    try {
      setRemovingId(movieId);
      setError("");

      await deleteFavorite(movieId);

      setFavorites((currentFavorites) =>
        currentFavorites.filter(
          (favorite) => favorite.movie_id !== movieId
        )
      );
    } catch (err) {
      console.error(err);
      setError("Não foi possível remover o filme.");
    } finally {
      setRemovingId(null);
    }
  };

  if (loading) {
    return (
      <main className="favorites-page">
        <p className="favorites-message">
          Carregando favoritos...
        </p>
      </main>
    );
  }

  return (
    <main className="favorites-page">
      <div className="favorites-header">
        <div>
          <h1>Meus Favoritos</h1>
          <p>
            Filmes salvos no banco de dados do Django.
          </p>
        </div>

        <Link to="/" className="favorites-back-button">
          ← Voltar ao catálogo
        </Link>
      </div>

      {error && (
        <p className="favorites-error">{error}</p>
      )}

      {favorites.length === 0 ? (
        <section className="favorites-empty">
          <h2>Nenhum filme favorito</h2>

          <p>
            Abra os detalhes de um filme e clique em
            “Adicionar aos favoritos”.
          </p>

          <Link to="/" className="favorites-catalog-button">
            Ver catálogo
          </Link>
        </section>
      ) : (
        <section className="favorites-grid">
          {favorites.map((movie) => (
            <article
              className="favorite-card"
              key={movie.movie_id}
            >
              <Link
                to={`/movie/${movie.movie_id}`}
                className="favorite-card-link"
              >
                <img
                  src={
                    movie.poster ||
                    "https://placehold.co/500x750?text=Sem+imagem"
                  }
                  alt={movie.title}
                />

                <div className="favorite-card-info">
                  <h2>{movie.title}</h2>

                  <p>
                    ⭐{" "}
                    {Number(
                      movie.vote_average || 0
                    ).toFixed(1)}
                  </p>

                  <p>
                    {movie.release_date ||
                      "Data não informada"}
                  </p>
                </div>
              </Link>

              <button
                type="button"
                className="remove-favorite-button"
                disabled={removingId === movie.movie_id}
                onClick={() =>
                  handleRemoveFavorite(movie.movie_id)
                }
              >
                {removingId === movie.movie_id
                  ? "Removendo..."
                  : "Remover"}
              </button>
            </article>
          ))}
        </section>
      )}
    </main>
  );
}

export default Favorites;