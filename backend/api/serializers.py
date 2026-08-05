from rest_framework import serializers

from .models import ContactSubmission, Project, Testimonial


class ProjectListSerializer(serializers.ModelSerializer):
    class Meta:
        model = Project
        fields = [
            "slug",
            "title",
            "client_name",
            "industry",
            "service_tags",
            "summary",
            "cover_image",
            "year",
        ]


class ProjectDetailSerializer(serializers.ModelSerializer):
    class Meta:
        model = Project
        fields = [
            "slug",
            "title",
            "client_name",
            "industry",
            "service_tags",
            "summary",
            "body",
            "cover_image",
            "year",
        ]


class TestimonialSerializer(serializers.ModelSerializer):
    class Meta:
        model = Testimonial
        fields = ["quote", "author_name", "author_role", "author_company"]


class ContactSubmissionSerializer(serializers.ModelSerializer):
    # Honeypot: a field a human never sees or fills in. Any submission with
    # this populated is spam — rejected in validate(), not saved.
    website = serializers.CharField(required=False, allow_blank=True, write_only=True)

    class Meta:
        model = ContactSubmission
        fields = [
            "name",
            "email",
            "phone",
            "business_name",
            "service_interest",
            "message",
            "website",
        ]

    def validate_website(self, value):
        if value:
            raise serializers.ValidationError("Submission rejected.")
        return value

    def create(self, validated_data):
        validated_data.pop("website", None)
        return super().create(validated_data)
