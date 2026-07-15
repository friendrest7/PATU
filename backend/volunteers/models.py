from django.db import models

from config.base_models import TimeStampedUUIDModel


class Volunteer(TimeStampedUUIDModel):
    first_name = models.CharField(max_length=120)
    last_name = models.CharField(max_length=120)
    email = models.EmailField()
    phone = models.CharField(max_length=40)
    country = models.CharField(max_length=120)
    profession = models.CharField(max_length=120)
    skills = models.TextField()
    availability = models.CharField(max_length=120)
    motivation = models.TextField()
    resume = models.FileField(upload_to='resumes/', blank=True, null=True)
    status = models.CharField(max_length=40, default='pending')

    def __str__(self):
        return f'{self.first_name} {self.last_name}'
