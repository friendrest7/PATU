from rest_framework import serializers

from .models import Category, Comment, Project


class CategorySerializer(serializers.ModelSerializer):
    class Meta:
        model = Category
        fields = '__all__'


class CommentSerializer(serializers.ModelSerializer):
    class Meta:
        model = Comment
        fields = '__all__'


class ProjectSerializer(serializers.ModelSerializer):
    category_name = serializers.CharField(source='category.name', read_only=True)

    class Meta:
        model = Project
        fields = '__all__'


class ProjectSummarySerializer(serializers.ModelSerializer):
    category_name = serializers.CharField(source='category.name', read_only=True)

    class Meta:
        model = Project
        fields = ('id', 'title', 'slug', 'description', 'category', 'category_name', 'country', 'status', 'sdg_goal', 'budget', 'start_date', 'end_date', 'progress', 'image')
