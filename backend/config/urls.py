from django.conf import settings
from django.conf.urls.static import static
from django.contrib import admin
from django.urls import include, path
from rest_framework_simplejwt.views import TokenRefreshView

urlpatterns = [
    path('admin/', admin.site.urls),
    path('api/auth/', include('authentication.urls')),
    path('api/projects/', include('projects.urls')),
    path('api/volunteers/', include('volunteers.urls')),
    path('api/donations/', include('donations.urls')),
    path('api/news/', include('news.urls')),
    path('api/gallery/', include('gallery.urls')),
    path('api/contact/', include('contact.urls')),
    path('api/team/', include('team.urls')),
    path('api/assistant/', include('assistant.urls')),
    path('api/token/refresh/', TokenRefreshView.as_view(), name='token_refresh')
]

if settings.DEBUG:
    urlpatterns += static(settings.MEDIA_URL, document_root=settings.MEDIA_ROOT)
