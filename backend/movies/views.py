from rest_framework.decorators import api_view
from rest_framework.response import Response
from rest_framework import status

from .models import FavoriteMovie
from .serializers import FavoriteMovieSerializer
from .services import (
    get_popular_movies,
    search_movies,
    get_movie
)


@api_view(["GET"])
def popular_movies(request):
    try:
        data = get_popular_movies()
        return Response(data)
    except Exception as error:
        return Response(
            {"error": str(error)},
            status=status.HTTP_500_INTERNAL_SERVER_ERROR
        )


@api_view(["GET"])
def search(request):
    try:
        query = request.GET.get("query", "")

        data = search_movies(query)

        return Response(data)

    except Exception as error:
        return Response(
            {"error": str(error)},
            status=status.HTTP_500_INTERNAL_SERVER_ERROR
        )


@api_view(["GET"])
def movie_detail(request, movie_id):
    try:
        data = get_movie(movie_id)

        return Response(data)

    except Exception as error:
        return Response(
            {"error": str(error)},
            status=status.HTTP_500_INTERNAL_SERVER_ERROR
        )

@api_view(["GET"])
def favorites(request):
    movies = FavoriteMovie.objects.all()

    serializer = FavoriteMovieSerializer(movies, many=True)

    return Response(serializer.data)


@api_view(["POST"])
def add_favorite(request):
    serializer = FavoriteMovieSerializer(data=request.data)

    if serializer.is_valid():
        serializer.save()
        return Response(serializer.data, status=status.HTTP_201_CREATED)

    return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)


@api_view(["DELETE"])
def delete_favorite(request, movie_id):
    try:
        movie = FavoriteMovie.objects.get(movie_id=movie_id)

        movie.delete()

        return Response(
            {"message": "Filme removido dos favoritos."},
            status=status.HTTP_204_NO_CONTENT,
        )

    except FavoriteMovie.DoesNotExist:
        return Response(
            {"error": "Filme não encontrado."},
            status=status.HTTP_404_NOT_FOUND,
        )