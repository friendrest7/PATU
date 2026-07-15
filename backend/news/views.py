from rest_framework import permissions, viewsets

from config.permissions import IsStaffOrReadOnly

from .models import News
from .serializers import NewsSerializer


class NewsViewSet(viewsets.ModelViewSet):
    queryset = News.objects.all().order_by('-publish_date')
    serializer_class = NewsSerializer
    permission_classes = [IsStaffOrReadOnly]
    lookup_field = 'slug'
    search_fields = ['title', 'excerpt', 'content', 'category', 'tags']
    ordering_fields = ['publish_date', 'created_at']
