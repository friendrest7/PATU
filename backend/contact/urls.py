from django.urls import path
from rest_framework.routers import DefaultRouter

from .views import ContactMessageViewSet, NewsletterSubscriberViewSet

router = DefaultRouter()
router.register('newsletter', NewsletterSubscriberViewSet, basename='newsletter')

contact_messages = ContactMessageViewSet.as_view({'get': 'list', 'post': 'create'})

urlpatterns = [
    path('', contact_messages, name='contact_messages'),
    *router.urls
]
