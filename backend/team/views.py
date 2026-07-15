from rest_framework import permissions, viewsets

from config.permissions import IsStaffOrReadOnly

from .models import TeamMember
from .serializers import TeamMemberSerializer


class TeamMemberViewSet(viewsets.ModelViewSet):
    queryset = TeamMember.objects.all().order_by('name')
    serializer_class = TeamMemberSerializer
    permission_classes = [IsStaffOrReadOnly]
    search_fields = ['name', 'position', 'biography']
