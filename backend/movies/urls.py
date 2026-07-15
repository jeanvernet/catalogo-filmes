from django.urls import path
from . import views

urlpatterns = [

    path("movies/", views.popular_movies),

    path("search/", views.search),

    path("movie/<int:movie_id>/", views.movie_detail),

    path("favorites/", views.favorites),

    path("favorites/add/", views.add_favorite),

    path(
        "favorites/<int:movie_id>/",
        views.delete_favorite
    ),

]