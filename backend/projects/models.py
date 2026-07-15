from django.db import models

from config.base_models import TimeStampedUUIDModel
from config.cloudinary import CloudinaryImageField


class Category(TimeStampedUUIDModel):
    name = models.CharField(max_length=120, unique=True)
    slug = models.SlugField(max_length=140, unique=True)
    description = models.TextField(blank=True)

    def __str__(self):
        return self.name


class Project(TimeStampedUUIDModel):
    class Status(models.TextChoices):
        PLANNING = 'planning', 'Planning'
        ACTIVE = 'active', 'Active'
        COMPLETED = 'completed', 'Completed'

    title = models.CharField(max_length=200)
    slug = models.SlugField(max_length=220, unique=True)
    description = models.TextField()
    category = models.ForeignKey(Category, on_delete=models.SET_NULL, null=True, related_name='projects')
    country = models.CharField(max_length=120)
    status = models.CharField(max_length=20, choices=Status.choices, default=Status.PLANNING)
    sdg_goal = models.CharField(max_length=40)
    budget = models.DecimalField(max_digits=12, decimal_places=2, default=0)
    start_date = models.DateField()
    end_date = models.DateField(null=True, blank=True)
    progress = models.PositiveSmallIntegerField(default=0)
    objectives = models.JSONField(default=list, blank=True)
    achievements = models.JSONField(default=list, blank=True)
    expected_outcomes = models.JSONField(default=list, blank=True)
    volunteers = models.PositiveIntegerField(default=0)
    location = models.CharField(max_length=255, blank=True)
    image = CloudinaryImageField(blank=True, null=True)
    gallery = models.JSONField(default=list, blank=True)
    videos = models.JSONField(default=list, blank=True)

    def __str__(self):
        return self.title


class Comment(TimeStampedUUIDModel):
    project = models.ForeignKey(Project, on_delete=models.CASCADE, related_name='comments', null=True, blank=True)
    news_title = models.CharField(max_length=200, blank=True)
    author_name = models.CharField(max_length=120)
    author_email = models.EmailField(blank=True)
    body = models.TextField()
    is_approved = models.BooleanField(default=False)

    def __str__(self):
        return f'Comment by {self.author_name}'
