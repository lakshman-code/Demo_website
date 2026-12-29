from datetime import datetime, timezone
from sqlalchemy import Column, Integer, String, Text, Boolean, DateTime
from .database import Base


class Product(Base):
    __tablename__ = "products"

    id = Column(String(100), primary_key=True, index=True)
    name = Column(String(150), nullable=False)
    category = Column(String(100), nullable=False, index=True)
    description = Column(Text, nullable=False)
    image = Column(String(500), nullable=False)
    created_at = Column(DateTime, default=lambda: datetime.now(timezone.utc))


class Enquiry(Base):
    __tablename__ = "enquiries"

    id = Column(Integer, primary_key=True, index=True, autoincrement=True)
    company_name = Column(String(200), nullable=False)
    contact_person = Column(String(150), nullable=False)
    country = Column(String(120), nullable=False)
    email = Column(String(200), nullable=False, index=True)
    whatsapp_number = Column(String(50), nullable=False)
    products_required = Column(Text, nullable=False)  # JSON-encoded list
    required_quantity = Column(String(150), nullable=False)
    packaging_specifications = Column(Text, default="")
    destination_port = Column(String(150), nullable=False)
    purchase_frequency = Column(String(80), nullable=False)
    consent = Column(Boolean, default=True, nullable=False)
    status = Column(String(40), default="New", nullable=False, index=True)
    created_at = Column(DateTime, default=lambda: datetime.now(timezone.utc))
