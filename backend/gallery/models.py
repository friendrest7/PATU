from django.db import models

from config.base_models import TimeStampedUUIDModel
from config.cloudinary import CloudinaryImageField


class Gallery(TimeStampedUUIDModel):
    class MediaType(models.TextChoices):
        PHOTO = 'photo', 'Photo'
        VIDEO = 'video', 'Video'

    title = models.CharField(max_length=200)
    media_type = models.CharField(max_length=20, choices=MediaType.choices, default=MediaType.PHOTO)
    image = CloudinaryImageField(blank=True, null=True)
    video_url = models.URLField(blank=True)
    category = models.CharField(max_length=120, blank=True)
    alt_text = models.CharField(max_length=200, blank=True)

    def __str__(self):
        return self.title
