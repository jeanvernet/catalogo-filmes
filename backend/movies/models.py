from django.db import models


class FavoriteMovie(models.Model):
    movie_id = models.IntegerField(unique=True)
    title = models.CharField(max_length=255)
    poster = models.URLField()
    release_date = models.CharField(max_length=20)
    vote_average = models.FloatField()

    def __str__(self):
        return self.title