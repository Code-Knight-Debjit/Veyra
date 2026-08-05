from django.db import models
from django.utils.text import slugify


class Project(models.Model):
    """A Work page entry. Ships empty — PRODUCT.md: VEYRA has no real client
    work yet, and the frontend renders a labelled EmptyState rather than
    inventing any. Real projects drop in here with no code change."""

    title = models.CharField(max_length=200)
    slug = models.SlugField(max_length=220, unique=True, blank=True)
    client_name = models.CharField(max_length=200, blank=True)
    industry = models.CharField(max_length=100, blank=True)
    service_tags = models.JSONField(default=list, blank=True)
    summary = models.CharField(max_length=300)
    body = models.TextField(blank=True)
    cover_image = models.ImageField(upload_to="projects/", blank=True, null=True)
    year = models.PositiveIntegerField(blank=True, null=True)
    is_published = models.BooleanField(default=False)
    display_order = models.PositiveIntegerField(default=0)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        ordering = ["display_order", "-year", "title"]

    def __str__(self):
        return self.title

    def save(self, *args, **kwargs):
        if not self.slug:
            self.slug = slugify(self.title)
        super().save(*args, **kwargs)


class Testimonial(models.Model):
    """Ships empty. The pattern to follow — this API returns an empty list
    until a real quote exists, and the frontend Testimonials component
    renders nothing rather than a placeholder (PRODUCT.md, DESIGN.md rule #2)."""

    quote = models.TextField()
    author_name = models.CharField(max_length=150)
    author_role = models.CharField(max_length=150, blank=True)
    author_company = models.CharField(max_length=150, blank=True)
    is_published = models.BooleanField(default=False)
    display_order = models.PositiveIntegerField(default=0)
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ["display_order", "-created_at"]

    def __str__(self):
        return f"{self.author_name} — {self.quote[:40]}"


class ContactSubmission(models.Model):
    """A public, unauthenticated write — the real system boundary for this
    app, hence the honeypot field and scoped throttle on the view."""

    name = models.CharField(max_length=150)
    email = models.EmailField()
    phone = models.CharField(max_length=40, blank=True)
    business_name = models.CharField(max_length=200, blank=True)
    service_interest = models.CharField(max_length=100, blank=True)
    message = models.TextField()
    created_at = models.DateTimeField(auto_now_add=True)
    is_handled = models.BooleanField(default=False)

    class Meta:
        ordering = ["-created_at"]

    def __str__(self):
        return f"{self.name} <{self.email}> — {self.created_at:%Y-%m-%d}"
