from django.contrib import admin

from .models import Volunteer


@admin.register(Volunteer)
class VolunteerAdmin(admin.ModelAdmin):
    list_display = ('first_name', 'last_name', 'email', 'country', 'status', 'created_at')
    search_fields = ('first_name', 'last_name', 'email')
