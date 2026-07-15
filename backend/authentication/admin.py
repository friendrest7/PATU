from django.contrib import admin

from .models import User


@admin.register(User)
class UserAdmin(admin.ModelAdmin):
    list_display = ('email', 'username', 'role', 'is_staff', 'email_verified')
    search_fields = ('email', 'username')
    list_filter = ('role', 'is_staff', 'is_active')
