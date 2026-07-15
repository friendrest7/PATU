from rest_framework import permissions, viewsets

from config.permissions import IsStaffOrReadOnly

from .models import Category, Comment, Project
from .serializers import CategorySerializer, CommentSerializer, ProjectSerializer, ProjectSummarySerializer


class CategoryViewSet(viewsets.ModelViewSet):
    queryset = Category.objects.all().order_by('name')
    serializer_class = CategorySerializer
    permission_classes = [IsStaffOrReadOnly]
    lookup_field = 'slug'


class ProjectViewSet(viewsets.ModelViewSet):
    queryset = Project.objects.select_related('category').all().order_by('-created_at')
    serializer_class = ProjectSerializer
    permission_classes = [IsStaffOrReadOnly]
    lookup_field = 'slug'
    filterset_fields = ['category', 'country', 'status', 'sdg_goal', 'start_date', 'budget']
    search_fields = ['title', 'description', 'country', 'sdg_goal']
    ordering_fields = ['created_at', 'budget', 'start_date', 'progress']

    def get_serializer_class(self):
        if self.action == 'list':
            return ProjectSummarySerializer
        return ProjectSerializer


class CommentViewSet(viewsets.ModelViewSet):
    queryset = Comment.objects.all().order_by('-created_at')
    serializer_class = CommentSerializer

    def get_permissions(self):
        if self.action == 'create':
            return [permissions.AllowAny()]
        return [IsStaffOrReadOnly()]
