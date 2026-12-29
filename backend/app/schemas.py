from datetime import datetime
from typing import List, Optional
from pydantic import BaseModel, EmailStr, Field


class ProductBase(BaseModel):
    name: str = Field(..., min_length=2, max_length=150)
    category: str = Field(..., min_length=2, max_length=100)
    description: str = Field(..., min_length=5)
    image: Optional[str] = ""


class ProductCreate(ProductBase):
    pass


class ProductOut(ProductBase):
    id: str
    created_at: Optional[datetime] = None

    class Config:
        from_attributes = True


class EnquiryCreate(BaseModel):
    company_name: str = Field(..., min_length=2, max_length=200)
    contact_person: str = Field(..., min_length=2, max_length=150)
    country: str = Field(..., min_length=2, max_length=120)
    email: EmailStr
    whatsapp_number: str = Field(..., min_length=7, max_length=50)
    products_required: List[str] = Field(..., min_length=1)
    required_quantity: str = Field(..., min_length=1, max_length=150)
    packaging_specifications: Optional[str] = ""
    destination_port: str = Field(..., min_length=2, max_length=150)
    purchase_frequency: str = Field(..., min_length=2, max_length=80)
    consent: bool = True
    website_honeypot: Optional[str] = ""


class EnquiryOut(BaseModel):
    id: int
    company_name: str
    contact_person: str
    country: str
    email: str
    whatsapp_number: str
    products_required: List[str]
    required_quantity: str
    packaging_specifications: Optional[str] = ""
    destination_port: str
    purchase_frequency: str
    status: str
    created_at: datetime


class EnquiryStatusUpdate(BaseModel):
    status: str = Field(..., pattern="^(New|In Review|Quoted|Closed)$")


class LoginRequest(BaseModel):
    username: str
    password: str


class TokenResponse(BaseModel):
    access_token: str
    token_type: str = "bearer"
