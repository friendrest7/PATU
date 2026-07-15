from django.db import models

from config.base_models import TimeStampedUUIDModel


class ContactMessage(TimeStampedUUIDModel):
    name = models.CharField(max_length=160)
    email = models.EmailField()
    subject = models.CharField(max_length=220)
    message = models.TextField()
    is_read = models.BooleanField(default=False)

    def __str__(self):
        return f'{self.name} - {self.subject}'


class NewsletterSubscriber(TimeStampedUUIDModel):
    email = models.EmailField(unique=True)
    is_active = models.BooleanField(default=True)

    def __str__(self):
        return self.email
