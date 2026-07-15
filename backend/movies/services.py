import os

import requests
import truststore
from dotenv import load_dotenv

# Carrega as variáveis do arquivo .env
load_dotenv()

# Faz o Python usar os certificados confiáveis do Windows
truststore.inject_into_ssl()

TMDB_API_KEY = os.getenv("TMDB_API_KEY")
TMDB_BASE_URL = os.getenv(
    "TMDB_BASE_URL",
    "https://api.themoviedb.org/3",
)


def make_request(endpoint, params=None):
    if not TMDB_API_KEY:
        raise ValueError(
            "TMDB_API_KEY não foi configurada no arquivo .env."
        )

    request_params = {
        "api_key": TMDB_API_KEY,
        "language": "pt-BR",
    }

    if params:
        request_params.update(params)

    url = f"{TMDB_BASE_URL}{endpoint}"

    response = requests.get(
        url,
        params=request_params,
        timeout=15,
    )

    response.raise_for_status()

    return response.json()


def get_popular_movies():
    return make_request("/movie/popular")


def search_movies(query):
    if not query:
        raise ValueError("Informe um nome para pesquisar.")

    return make_request(
        "/search/movie",
        {
            "query": query,
            "include_adult": "false",
        },
    )


def get_movie(movie_id):
    if not movie_id:
        raise ValueError("O ID do filme é obrigatório.")

    return make_request(f"/movie/{movie_id}")