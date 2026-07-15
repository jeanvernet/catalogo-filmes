const BACKEND_URL = "http://127.0.0.1:8000/api";

async function request(url, options = {}) {
  const response = await fetch(url, options);

  const data = await response.json();

  if (!response.ok) {
    throw new Error(
      data.error || "Não foi possível carregar os dados."
    );
  }

  return data;
}

export const fetchMovies = async (search = "") => {
  let url;

  if (search.trim() !== "") {
    const query = encodeURIComponent(search);

    url = `${BACKEND_URL}/search/?query=${query}`;
  } else {
    url = `${BACKEND_URL}/movies/`;
  }

  const data = await request(url);

  return data.results || [];
};

export const fetchMovieById = async (movieId) => {
  return request(`${BACKEND_URL}/movie/${movieId}/`);
};

export const fetchFavorites = async () => {
  return request(`${BACKEND_URL}/favorites/`);
};

export const addFavorite = async (movie) => {
  const favoriteData = {
    movie_id: movie.id,
    title: movie.title,
    poster: movie.poster_path
      ? `https://image.tmdb.org/t/p/w500${movie.poster_path}`
      : "",
    release_date: movie.release_date || "",
    vote_average: movie.vote_average || 0,
  };

  return request(`${BACKEND_URL}/favorites/add/`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(favoriteData),
  });
};

export const deleteFavorite = async (movieId) => {
  const response = await fetch(
    `${BACKEND_URL}/favorites/${movieId}/`,
    {
      method: "DELETE",
    }
  );

  if (!response.ok && response.status !== 204) {
    const data = await response.json();

    throw new Error(
      data.error || "Não foi possível remover o favorito."
    );
  }

  return true;
};