import logging

from django.conf import settings
from django.core.mail import send_mail

logger = logging.getLogger(__name__)


def send_contact_notification(submission):
    """Best-effort notification email. A visitor's submission was already
    saved by the time this runs, so a mail failure must never surface as an
    error to them — it's logged and swallowed instead."""
    if not settings.CONTACT_NOTIFY_TO:
        return

    subject = f"New VEYRA contact form submission — {submission.name}"
    body = (
        f"Name: {submission.name}\n"
        f"Email: {submission.email}\n"
        f"Phone: {submission.phone or '—'}\n"
        f"Business: {submission.business_name or '—'}\n"
        f"Service interest: {submission.service_interest or '—'}\n\n"
        f"Message:\n{submission.message}\n"
    )

    try:
        send_mail(
            subject=subject,
            message=body,
            from_email=settings.DEFAULT_FROM_EMAIL,
            recipient_list=[settings.CONTACT_NOTIFY_TO],
            fail_silently=False,
        )
    except Exception:
        logger.exception("Failed to send contact notification email for submission %s", submission.pk)
