import json
import os
import re
import secrets
from datetime import datetime, timedelta, timezone
from typing import List

import jwt
from dotenv import load_dotenv
from fastapi import Depends, FastAPI, Header, HTTPException, status
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import Response
from sqlalchemy.orm import Session

from .database import Base, SessionLocal, engine, get_db
from .email_service import send_enquiry_notification
from .models import Enquiry, Product
from .schemas import (
    EnquiryCreate,
    EnquiryOut,
    EnquiryStatusUpdate,
    LoginRequest,
    ProductCreate,
    ProductOut,
    TokenResponse,
)

load_dotenv()

ADMIN_USERNAME = os.getenv("ADMIN_USERNAME", "admin")
ADMIN_PASSWORD = os.getenv("ADMIN_PASSWORD", "ChangeMeStrongPassword123!")
JWT_SECRET = os.getenv("JWT_SECRET", "dev-secret-change-in-production-dakshesh-agro")
JWT_ALGORITHM = "HS256"

CORS_ORIGINS = [
    origin.strip()
    for origin in os.getenv("CORS_ORIGINS", "http://localhost:5173,http://127.0.0.1:5173").split(",")
    if origin.strip()
]

SEED_PRODUCTS = [
    {
        "id": "onion",
        "name": "Onion",
        "category": "Fresh Vegetables",
        "description": "Sourced from reliable farming networks in Tamil Nadu with careful sorting and grading suited to buyer requirements.",
        "image": "https://images.unsplash.com/photo-1618512496248-a07fe83aa8cb?auto=format&fit=crop&w=900&q=80",
    },
    {
        "id": "tomato",
        "name": "Tomato",
        "category": "Fresh Vegetables",
        "description": "Farm-sourced red tomatoes selected for freshness and uniform handling for domestic and international trade enquiries.",
        "image": "https://images.unsplash.com/photo-1546094096-0df4bcaaa337?auto=format&fit=crop&w=900&q=80",
    },
    {
        "id": "green-chilli",
        "name": "Green Chilli",
        "category": "Fresh Vegetables",
        "description": "Fresh Indian green chillies sourced directly from regional farms with attention to sorting, hygiene and packaging.",
        "image": "https://images.unsplash.com/photo-1588252303782-cb80119abd6d?auto=format&fit=crop&w=900&q=80",
    },
    {
        "id": "drumstick",
        "name": "Drumstick",
        "category": "Fresh Vegetables",
        "description": "South Indian drumsticks (Moringa pods) sourced from trusted agricultural networks with customized packing options.",
        "image": "https://images.unsplash.com/photo-1601493700631-2b16ec4b4716?auto=format&fit=crop&w=900&q=80",
    },
    {
        "id": "brinjal",
        "name": "Brinjal",
        "category": "Fresh Vegetables",
        "description": "Fresh brinjal (eggplant) varieties sourced based on buyer preferences, grading standards and export feasibility.",
        "image": "https://images.unsplash.com/photo-1615484477778-ca3b77940c25?auto=format&fit=crop&w=900&q=80",
    },
    {
        "id": "okra",
        "name": "Okra (Ladies Finger)",
        "category": "Fresh Vegetables",
        "description": "Tender green okra harvested and handled with care to support international buyer quality expectations.",
        "image": "https://images.unsplash.com/photo-1425543103986-22abb7d7e8d2?auto=format&fit=crop&w=900&q=80",
    },
    {
        "id": "bitter-gourd",
        "name": "Bitter Gourd",
        "category": "Fresh Vegetables",
        "description": "Fresh bitter gourd sourced from Tamil Nadu farmers, prepared according to buyer packaging and handling requests.",
        "image": "https://images.unsplash.com/photo-1567375698348-5d9d5ae99de0?auto=format&fit=crop&w=900&q=80",
    },
    {
        "id": "bottle-gourd",
        "name": "Bottle Gourd",
        "category": "Fresh Vegetables",
        "description": "Quality bottle gourd sourced through farm-level coordination with a focus on freshness and safe transit packaging.",
        "image": "https://images.unsplash.com/photo-1598170845058-32b9d6a5da37?auto=format&fit=crop&w=900&q=80",
    },
    {
        "id": "ridge-gourd",
        "name": "Ridge Gourd",
        "category": "Fresh Vegetables",
        "description": "Fresh ridge gourd supplied to meet importer, wholesaler and food trading company enquiry specifications.",
        "image": "https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&w=900&q=80",
    },
    {
        "id": "drumstick-leaves",
        "name": "Drumstick Leaves",
        "category": "Fresh Vegetables",
        "description": "Fresh moringa (drumstick) leaves sourced from regional farms with careful post-harvest handling and packaging.",
        "image": "https://images.unsplash.com/photo-1576045057995-568f588f82fb?auto=format&fit=crop&w=900&q=80",
    },
    {
        "id": "moringa-products",
        "name": "Moringa Products",
        "category": "Fresh Vegetables",
        "description": "Sourcing opportunities for moringa-based agricultural products tailored to international buyer requirements.",
        "image": "https://images.unsplash.com/photo-1515543237350-b3eea1ec8082?auto=format&fit=crop&w=900&q=80",
    },
    {
        "id": "farm-fresh-eggs",
        "name": "Farm Fresh Eggs",
        "category": "Farm Fresh Eggs",
        "description": "We focus on supplying quality farm fresh eggs with proper handling, grading and packaging requirements.",
        "image": "https://images.unsplash.com/photo-1582722872445-44dc5f7e3c8f?auto=format&fit=crop&w=900&q=80",
    },
    {
        "id": "country-chicken-eggs",
        "name": "Country Chicken Eggs",
        "category": "Country Chicken Eggs",
        "description": "We are developing supply opportunities for country chicken eggs (Native / Desi Chicken Eggs), targeting buyers interested in traditional poultry products.",
        "image": "https://images.unsplash.com/photo-1506976785307-8732e854ad03?auto=format&fit=crop&w=900&q=80",
    },
    {
        "id": "agricultural-products",
        "name": "Agricultural Products",
        "category": "Agricultural Products",
        "description": "We also explore opportunities in sourcing and supplying other agricultural products based on international market demand.",
        "image": "https://images.unsplash.com/photo-1500937386664-56d1dfef3854?auto=format&fit=crop&w=900&q=80",
    },
]

app = FastAPI(title="Dakshesh Agrosciences API", version="1.0.0")

app.add_middleware(
    CORSMiddleware,
    allow_origins=CORS_ORIGINS,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


def init_db():
    Base.metadata.create_all(bind=engine)
    db = SessionLocal()
    try:
        if db.query(Product).count() == 0:
            for item in SEED_PRODUCTS:
                db.add(Product(**item))
            db.commit()
    finally:
        db.close()


init_db()


def verify_admin_token(authorization: str = Header(default="")):
    if not authorization.startswith("Bearer "):
        raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED, detail="Missing token")
    token = authorization.replace("Bearer ", "", 1).strip()
    try:
        payload = jwt.decode(token, JWT_SECRET, algorithms=[JWT_ALGORITHM])
        return payload.get("sub")
    except jwt.PyJWTError:
        raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED, detail="Invalid or expired token")


def _slugify(value: str) -> str:
    slug = re.sub(r"[^a-z0-9]+", "-", value.lower()).strip("-")
    return slug or f"product-{secrets.token_hex(3)}"


def _serialize_enquiry(enq: Enquiry) -> EnquiryOut:
    try:
        products = json.loads(enq.products_required)
    except Exception:
        products = []
    return EnquiryOut(
        id=enq.id,
        company_name=enq.company_name,
        contact_person=enq.contact_person,
        country=enq.country,
        email=enq.email,
        whatsapp_number=enq.whatsapp_number,
        products_required=products,
        required_quantity=enq.required_quantity,
        packaging_specifications=enq.packaging_specifications or "",
        destination_port=enq.destination_port,
        purchase_frequency=enq.purchase_frequency,
        status=enq.status,
        created_at=enq.created_at,
    )


def _generate_minimal_pdf() -> bytes:
    """Generate a clean valid single-page PDF company profile with zero extra dependencies."""
    lines = [
        "DAKSHESH AGROSCIENCES",
        "Science in Farming. Excellence in Harvest.",
        "--------------------------------------------------",
        "Bringing the Best of Indian Agriculture to the World.",
        "Location: Tamil Nadu, India",
        "",
        "ABOUT US:",
        "An emerging agricultural sourcing, supply and international",
        "export business based in Tamil Nadu, India.",
        "",
        "PRODUCT FOCUS:",
        "- Fresh Vegetables (Onion, Tomato, Green Chilli, Drumstick,",
        "  Brinjal, Okra, Gourds, Drumstick Leaves, Moringa Products)",
        "- Farm Fresh Eggs",
        "- Country Chicken Eggs (Native / Desi Chicken Eggs)",
        "- Additional Agricultural Products (On Enquiry)",
        "",
        "CORE VALUES:",
        "Quality | Integrity | Reliability | Sustainability | Customer Satisfaction",
        "",
        "NOTE:",
        "Product availability, specifications, packaging and export",
        "feasibility are subject to buyer requirements and regulations.",
    ]
    text_ops = ["BT", "/F1 12 Tf", "50 750 Td", "18 TL"]
    for i, line in enumerate(lines):
        escaped = line.replace("\\", "\\\\").replace("(", "\\(").replace(")", "\\)")
        if i == 0:
            text_ops.append(f"/F1 18 Tf ({escaped}) Tj T* /F1 11 Tf")
        else:
            text_ops.append(f"({escaped}) Tj T*")
    text_ops.append("ET")
    stream = "\n".join(text_ops).encode("latin-1")

    objects = [
        b"1 0 obj << /Type /Catalog /Pages 2 0 R >> endobj\n",
        b"2 0 obj << /Type /Pages /Kids [3 0 R] /Count 1 >> endobj\n",
        b"3 0 obj << /Type /Page /Parent 2 0 R /MediaBox [0 0 612 792] /Contents 4 0 R /Resources << /Font << /F1 5 0 R >> >> >> endobj\n",
        f"4 0 obj << /Length {len(stream)} >> stream\n".encode("latin-1") + stream + b"\nendstream endobj\n",
        b"5 0 obj << /Type /Font /Subtype /Type1 /BaseFont /Helvetica >> endobj\n",
    ]
    pdf = bytearray(b"%PDF-1.4\n")
    offsets = []
    for obj in objects:
        offsets.append(len(pdf))
        pdf.extend(obj)
    xref_pos = len(pdf)
    pdf.extend(f"xref\n0 {len(objects) + 1}\n0000000000 65535 f \n".encode("latin-1"))
    for off in offsets:
        pdf.extend(f"{off:010d} 00000 n \n".encode("latin-1"))
    pdf.extend(
        f"trailer << /Size {len(objects) + 1} /Root 1 0 R >>\nstartxref\n{xref_pos}\n%%EOF\n".encode("latin-1")
    )
    return bytes(pdf)


@app.get("/api/health")
def health():
    return {"status": "ok", "service": "Dakshesh Agrosciences API"}


@app.post("/api/admin/login", response_model=TokenResponse)
def admin_login(payload: LoginRequest):
    valid_user = secrets.compare_digest(payload.username, ADMIN_USERNAME)
    valid_pass = secrets.compare_digest(payload.password, ADMIN_PASSWORD)
    if not (valid_user and valid_pass):
        raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED, detail="Invalid credentials")

    exp = datetime.now(timezone.utc) + timedelta(hours=12)
    token = jwt.encode({"sub": payload.username, "exp": exp}, JWT_SECRET, algorithm=JWT_ALGORITHM)
    return TokenResponse(access_token=token)


@app.get("/api/products", response_model=List[ProductOut])
def list_products(db: Session = Depends(get_db)):
    return db.query(Product).order_by(Product.created_at.asc()).all()


@app.post("/api/products", response_model=ProductOut, status_code=status.HTTP_201_CREATED)
def create_product(
    payload: ProductCreate,
    db: Session = Depends(get_db),
    _: str = Depends(verify_admin_token),
):
    product_id = _slugify(payload.name)
    if db.query(Product).filter(Product.id == product_id).first():
        product_id = f"{product_id}-{secrets.token_hex(2)}"

    image_url = payload.image or "https://images.unsplash.com/photo-1500937386664-56d1dfef3854?auto=format&fit=crop&w=900&q=80"
    product = Product(
        id=product_id,
        name=payload.name.strip(),
        category=payload.category.strip(),
        description=payload.description.strip(),
        image=image_url,
    )
    db.add(product)
    db.commit()
    db.refresh(product)
    return product


@app.delete("/api/products/{product_id}")
def delete_product(
    product_id: str,
    db: Session = Depends(get_db),
    _: str = Depends(verify_admin_token),
):
    product = db.query(Product).filter(Product.id == product_id).first()
    if not product:
        raise HTTPException(status_code=404, detail="Product not found")
    db.delete(product)
    db.commit()
    return {"deleted": True, "id": product_id}


@app.post("/api/enquiries", response_model=EnquiryOut, status_code=status.HTTP_201_CREATED)
def create_enquiry(payload: EnquiryCreate, db: Session = Depends(get_db)):
    # Spam trap
    if payload.website_honeypot:
        raise HTTPException(status_code=400, detail="Invalid submission")
    if not payload.consent:
        raise HTTPException(status_code=400, detail="Privacy consent is required")

    enquiry = Enquiry(
        company_name=payload.company_name.strip(),
        contact_person=payload.contact_person.strip(),
        country=payload.country.strip(),
        email=payload.email.strip(),
        whatsapp_number=payload.whatsapp_number.strip(),
        products_required=json.dumps(payload.products_required),
        required_quantity=payload.required_quantity.strip(),
        packaging_specifications=(payload.packaging_specifications or "").strip(),
        destination_port=payload.destination_port.strip(),
        purchase_frequency=payload.purchase_frequency.strip(),
        consent=payload.consent,
        status="New",
    )
    db.add(enquiry)
    db.commit()
    db.refresh(enquiry)

    send_enquiry_notification(payload.model_dump())
    return _serialize_enquiry(enquiry)


@app.get("/api/enquiries", response_model=List[EnquiryOut])
def list_enquiries(
    db: Session = Depends(get_db),
    _: str = Depends(verify_admin_token),
):
    rows = db.query(Enquiry).order_by(Enquiry.created_at.desc()).all()
    return [_serialize_enquiry(r) for r in rows]


@app.patch("/api/enquiries/{enquiry_id}/status", response_model=EnquiryOut)
def update_enquiry_status(
    enquiry_id: int,
    payload: EnquiryStatusUpdate,
    db: Session = Depends(get_db),
    _: str = Depends(verify_admin_token),
):
    enquiry = db.query(Enquiry).filter(Enquiry.id == enquiry_id).first()
    if not enquiry:
        raise HTTPException(status_code=404, detail="Enquiry not found")
    enquiry.status = payload.status
    db.commit()
    db.refresh(enquiry)
    return _serialize_enquiry(enquiry)


@app.get("/api/company-profile/pdf")
def download_company_profile():
    pdf_bytes = _generate_minimal_pdf()
    return Response(
        content=pdf_bytes,
        media_type="application/pdf",
        headers={
            "Content-Disposition": 'attachment; filename="Dakshesh-Agrosciences-Company-Profile.pdf"'
        },
    )
