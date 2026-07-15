import { useEffect, useState } from "react";
import { Routes, Route } from "react-router-dom";

import Header from "./components/Header";
import MovieCard from "./components/MovieCard";
import MovieDetails from "./pages/MovieDetails";
import Favorites from "./pages/Favorites";

import { fetchMovies } from "./services/api";

import "./styles/App.css";

function App() {
  const [movies, setMovies] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const loadMovies = async () => {
      try {
        setLoading(true);
        setError("");

        const data = await fetchMovies(search);

        setMovies(data);
      } catch (err) {
        console.error(err);
        setError("Não foi possível carregar os filmes.");
      } finally {
        setLoading(false);
      }
    };

    loadMovies();
  }, [search]);

  return (
    <Routes>
      <Route
        path="/"
        element={
          <div>
            <Header
              search={search}
              setSearch={setSearch}
            />

            {loading && (
              <p className="movies-message">
                Carregando filmes...
              </p>
            )}

            {error && (
              <p className="movies-error">
                {error}
              </p>
            )}

            {!loading && !error && movies.length === 0 && (
              <p className="movies-message">
                Nenhum filme encontrado.
              </p>
            )}

            {!loading && !error && (
              <div className="movies-container">
                {movies.map((movie) => (
                  <MovieCard
                    key={movie.id}
                    movie={movie}
                  />
                ))}
              </div>
            )}
          </div>
        }
      />

      <Route
        path="/movie/:id"
        element={<MovieDetails />}
      />

      <Route
        path="/favorites"
        element={<Favorites />}
      />
    </Routes>
  );
}

export default App;