from django.contrib import admin

from .models import Category, Comment, Project


@admin.register(Category)
class CategoryAdmin(admin.ModelAdmin):
    prepopulated_fields = {'slug': ('name',)}
    list_display = ('name', 'slug')


@admin.register(Project)
class ProjectAdmin(admin.ModelAdmin):
    prepopulated_fields = {'slug': ('title',)}
    list_display = ('title', 'country', 'status', 'progress', 'created_at')
    list_filter = ('status', 'country', 'category')
    search_fields = ('title', 'description')


@admin.register(Comment)
class CommentAdmin(admin.ModelAdmin):
    list_display = ('author_name', 'project', 'is_approved', 'created_at')
    list_filter = ('is_approved',)
