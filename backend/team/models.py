from django.db import models

from config.base_models import TimeStampedUUIDModel
from config.cloudinary import CloudinaryImageField


class TeamMember(TimeStampedUUIDModel):
    name = models.CharField(max_length=160)
    position = models.CharField(max_length=160)
    biography = models.TextField()
    image = CloudinaryImageField(blank=True, null=True)
    social_links = models.JSONField(default=dict, blank=True)

    def __str__(self):
        return self.name
