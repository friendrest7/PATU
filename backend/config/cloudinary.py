from django.db import models

try:
    from cloudinary.models import CloudinaryField as CloudinaryImageField
except Exception:
    CloudinaryImageField = models.ImageField
