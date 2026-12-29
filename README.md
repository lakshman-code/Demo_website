# Dakshesh Agrosciences – Agricultural Export Website

> **Science in Farming. Excellence in Harvest.**  
> **DAKSHESH AGROSCIENCES – Connecting Indian Agriculture to Global Markets.**

A modern, responsive full-stack corporate website and B2B enquiry platform for **Dakshesh Agrosciences** (Tamil Nadu, India).

---

## Tech Stack

- **Frontend:** React 18, Vite, Tailwind CSS, React Router DOM, Lucide React, Framer Motion, React Hook Form, Zod
- **Backend:** Python FastAPI, SQLAlchemy (SQLite locally / PostgreSQL in production), Pydantic, PyJWT, SMTP Email Notifications
- **SEO & Accessibility:** Semantic HTML, dynamic page titles & meta descriptions, Open Graph metadata, `sitemap.xml`, `robots.txt`, lazy-loaded images

---

## Project Structure

```text
d:\Divya_mam\
├── index.html
├── package.json
├── vite.config.js
├── tailwind.config.js
├── .env.example
├── public/
│   ├── robots.txt
│   └── sitemap.xml
├── src/
│   ├── components/
│   │   ├── Navbar.jsx
│   │   ├── Footer.jsx
│   │   ├── Hero.jsx
│   │   ├── BusinessCard.jsx
│   │   ├── ProductCard.jsx
│   │   ├── EnquiryForm.jsx
│   │   ├── CTASection.jsx
│   │   └── SEO.jsx
│   ├── pages/
│   │   ├── Home.jsx
│   │   ├── About.jsx
│   │   ├── Products.jsx
│   │   ├── WhyChooseUs.jsx
│   │   ├── ExportSolutions.jsx
│   │   ├── Contact.jsx
│   │   ├── PrivacyPolicy.jsx
│   │   ├── Terms.jsx
│   │   ├── Admin.jsx
│   │   └── NotFound.jsx
│   ├── data/
│   │   └── products.js
│   ├── lib/
│   │   └── api.js
│   ├── styles/
│   │   └── global.css
│   ├── App.jsx
│   └── main.jsx
└── backend/
    ├── requirements.txt
    ├── .env.example
    └── app/
        ├── database.py
        ├── models.py
        ├── schemas.py
        ├── email_service.py
        └── main.py
```

---

## Local Development

### 1. Frontend

```bash
cp .env.example .env
npm install
npm run dev
```

Frontend runs at `http://localhost:5173`.

### 2. Backend (FastAPI)

```bash
cd backend
cp .env.example .env
pip install -r requirements.txt
uvicorn app.main:app --reload --port 8000
```

Backend API runs at `http://localhost:8000` (interactive docs at `http://localhost:8000/docs`).

- On first startup, the database is automatically initialized and seeded with all 14 products.
- Default admin credentials are set in `backend/.env` (`ADMIN_USERNAME` / `ADMIN_PASSWORD`). **Change these and `JWT_SECRET` before deploying to production.**

---

## Features

- **Pages:** Home, About Us, Products Catalogue (with category filtering), Why Choose Us, Export Solutions, Contact Us, Privacy Policy, Terms & Conditions, Admin Portal (`/admin`), and 404 Page.
- **B2B Enquiry Form:** React Hook Form + Zod validation, multi-select products, international WhatsApp phone support, honeypot spam protection, privacy consent, loading/success/error states, database persistence, and configurable SMTP email notifications.
- **Admin Dashboard:** JWT-protected dashboard to view incoming enquiries, update enquiry status (`New`, `In Review`, `Quoted`, `Closed`), and add/remove catalogue products.
- **Company Profile PDF:** Downloadable PDF generated via `/api/company-profile/pdf`.

---

## Deployment Notes

- **Frontend:** Run `npm run build` and deploy `dist/` to Vercel, Netlify, or any static host. Configure `VITE_API_URL` to point to your deployed FastAPI backend URL.
- **Backend:** Deploy `backend/` to Render, Railway, Fly.io, or a VPS with `uvicorn app.main:app --host 0.0.0.0 --port $PORT`. Set `DATABASE_URL` to your managed PostgreSQL connection string, update `CORS_ORIGINS`, and configure SMTP credentials securely as environment variables.

# Demo_website
