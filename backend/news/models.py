from django.db import models

from config.base_models import TimeStampedUUIDModel
from config.cloudinary import CloudinaryImageField


class News(TimeStampedUUIDModel):
    title = models.CharField(max_length=220)
    slug = models.SlugField(max_length=240, unique=True)
    category = models.CharField(max_length=120)
    author = models.CharField(max_length=120)
    publish_date = models.DateField()
    excerpt = models.TextField(blank=True)
    content = models.TextField()
    tags = models.JSONField(default=list, blank=True)
    image = CloudinaryImageField(blank=True, null=True)

    def __str__(self):
        return self.title
