from rest_framework import generics, viewsets
from rest_framework.decorators import api_view, throttle_classes
from rest_framework.response import Response
from rest_framework.throttling import ScopedRateThrottle

from .emails import send_contact_notification
from .models import Project, Testimonial
from .serializers import (
    ContactSubmissionSerializer,
    ProjectDetailSerializer,
    ProjectListSerializer,
    TestimonialSerializer,
)


class ProjectViewSet(viewsets.ReadOnlyModelViewSet):
    queryset = Project.objects.filter(is_published=True)
    lookup_field = "slug"

    def get_serializer_class(self):
        if self.action == "retrieve":
            return ProjectDetailSerializer
        return ProjectListSerializer


class TestimonialListView(generics.ListAPIView):
    queryset = Testimonial.objects.filter(is_published=True)
    serializer_class = TestimonialSerializer


class ContactCreateView(generics.CreateAPIView):
    serializer_class = ContactSubmissionSerializer
    throttle_classes = [ScopedRateThrottle]
    throttle_scope = "contact"

    def perform_create(self, serializer):
        submission = serializer.save()
        send_contact_notification(submission)


@api_view(["GET"])
@throttle_classes([])
def health(request):
    return Response({"status": "ok"})
