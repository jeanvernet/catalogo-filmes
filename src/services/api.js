const API_KEY = "8f996dc770d65ecceb5639905fcd0044";
const BASE_URL = "https://api.themoviedb.org/3";

export const fetchMovies = async (search = "") => {
  let url = "";

  if (search && search.trim() !== "") {
    url = `${BASE_URL}/search/movie?api_key=${API_KEY}&query=${search}&language=pt-BR`;
  } else {
    url = `${BASE_URL}/movie/popular?api_key=${API_KEY}&language=pt-BR`;
  }

  const response = await fetch(url);

  const data = await response.json();

  return data.results;
};