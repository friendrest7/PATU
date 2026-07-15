from rest_framework import permissions, viewsets

from config.permissions import IsStaffOrReadOnly

from .models import Gallery
from .serializers import GallerySerializer


class GalleryViewSet(viewsets.ModelViewSet):
    queryset = Gallery.objects.all().order_by('-created_at')
    serializer_class = GallerySerializer
    permission_classes = [IsStaffOrReadOnly]
    search_fields = ['title', 'category', 'media_type']
