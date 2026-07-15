from django.urls import path
from rest_framework.routers import DefaultRouter

from .views import CategoryViewSet, CommentViewSet, ProjectViewSet

router = DefaultRouter()
router.register('categories', CategoryViewSet, basename='categories')
router.register('comments', CommentViewSet, basename='comments')

project_list = ProjectViewSet.as_view({'get': 'list', 'post': 'create'})
project_detail = ProjectViewSet.as_view({'get': 'retrieve', 'put': 'update', 'patch': 'partial_update', 'delete': 'destroy'})

urlpatterns = [
    path('', project_list, name='projects-list'),
    path('<slug:slug>/', project_detail, name='projects-detail'),
    *router.urls
]
