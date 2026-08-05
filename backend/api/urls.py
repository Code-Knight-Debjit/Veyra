from rest_framework.routers import DefaultRouter

from django.urls import path

from .views import ContactCreateView, ProjectViewSet, TestimonialListView, health

router = DefaultRouter()
router.register("projects", ProjectViewSet, basename="project")

urlpatterns = [
    path("testimonials/", TestimonialListView.as_view(), name="testimonial-list"),
    path("contact/", ContactCreateView.as_view(), name="contact-create"),
    path("health/", health, name="health"),
] + router.urls
