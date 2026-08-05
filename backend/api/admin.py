from django.contrib import admin

from .models import ContactSubmission, Project, Testimonial


@admin.register(Project)
class ProjectAdmin(admin.ModelAdmin):
    list_display = ["title", "industry", "year", "is_published", "display_order"]
    list_filter = ["is_published", "industry"]
    search_fields = ["title", "client_name", "industry"]
    prepopulated_fields = {"slug": ["title"]}


@admin.register(Testimonial)
class TestimonialAdmin(admin.ModelAdmin):
    list_display = ["author_name", "author_company", "is_published", "display_order"]
    list_filter = ["is_published"]
    search_fields = ["author_name", "author_company", "quote"]


@admin.register(ContactSubmission)
class ContactSubmissionAdmin(admin.ModelAdmin):
    list_display = ["name", "email", "business_name", "created_at", "is_handled"]
    list_filter = ["is_handled", "created_at"]
    search_fields = ["name", "email", "business_name", "message"]
    readonly_fields = ["name", "email", "phone", "business_name", "service_interest", "message", "created_at"]
