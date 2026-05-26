import { useEffect, useState } from "react";
import { Routes, Route } from "react-router-dom";

import Header from "./components/Header";
import MovieCard from "./components/MovieCard";
import MovieDetails from "./pages/MovieDetails";

import { fetchMovies } from "./services/api";

import "./styles/App.css";

function App() {
  const [movies, setMovies] = useState([]);
  const [search, setSearch] = useState("");

  useEffect(() => {
    const loadMovies = async () => {
      const data = await fetchMovies(search);
      setMovies(data);
    };

    loadMovies();
  }, [search]);

  return (
    <Routes>
      <Route
        path="/"
        element={
          <div>
            <Header search={search} setSearch={setSearch} />

            <div className="movies-container">
              {movies.map((movie) => (
                <MovieCard key={movie.id} movie={movie} />
              ))}
            </div>
          </div>
        }
      />

      <Route path="/movie/:id" element={<MovieDetails />} />
    </Routes>
  );
}

export default App;