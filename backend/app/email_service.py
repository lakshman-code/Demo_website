import logging
import os
import smtplib
from email.message import EmailMessage

logger = logging.getLogger(__name__)


def send_enquiry_notification(enquiry_data: dict) -> bool:
    """Send an email notification using configurable SMTP environment variables."""
    smtp_host = os.getenv("SMTP_HOST", "")
    smtp_port = int(os.getenv("SMTP_PORT", "587"))
    smtp_user = os.getenv("SMTP_USER", "")
    smtp_password = os.getenv("SMTP_PASSWORD", "")
    notification_email = os.getenv("NOTIFICATION_EMAIL", "")

    if not all([smtp_host, smtp_user, smtp_password, notification_email]):
        logger.info("SMTP credentials not configured; skipping email notification.")
        return False

    msg = EmailMessage()
    msg["Subject"] = f"New B2B Enquiry: {enquiry_data['company_name']} ({enquiry_data['country']})"
    msg["From"] = smtp_user
    msg["To"] = notification_email

    products = ", ".join(enquiry_data.get("products_required", []))
    body = (
        f"New Business Enquiry received on Dakshesh Agrosciences website:\n\n"
        f"Company Name: {enquiry_data['company_name']}\n"
        f"Contact Person: {enquiry_data['contact_person']}\n"
        f"Country: {enquiry_data['country']}\n"
        f"Email: {enquiry_data['email']}\n"
        f"WhatsApp: {enquiry_data['whatsapp_number']}\n"
        f"Products Required: {products}\n"
        f"Required Quantity: {enquiry_data['required_quantity']}\n"
        f"Packaging Specifications: {enquiry_data.get('packaging_specifications', 'N/A')}\n"
        f"Destination Port: {enquiry_data['destination_port']}\n"
        f"Expected Purchase Frequency: {enquiry_data['purchase_frequency']}\n"
    )
    msg.set_content(body)

    try:
        with smtplib.SMTP(smtp_host, smtp_port, timeout=10) as server:
            server.starttls()
            server.login(smtp_user, smtp_password)
            server.send_message(msg)
        return True
    except Exception as exc:
        logger.error("Failed to send enquiry email notification: %s", exc)
        return False
