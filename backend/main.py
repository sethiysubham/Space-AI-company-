"""Production-ready FastAPI backend for Space Robotech Services."""

import os
import re
import uuid
from contextlib import asynccontextmanager
from pathlib import Path
from urllib.parse import urlparse

from fastapi import Depends, FastAPI, File, Form, HTTPException, UploadFile, status
from fastapi.middleware.cors import CORSMiddleware
from sqlalchemy.orm import Session

from database import Base, engine, get_db
from models import CareerApplication, ContactEnquiry
from schemas import ContactEnquiryCreate, SubmissionResponse

ALLOWED_EXTENSIONS = {".pdf", ".doc", ".docx"}
ALLOWED_MIME_TYPES = {
    "application/pdf",
    "application/msword",
    "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
}
MAX_RESUME_BYTES = 5 * 1024 * 1024
UPLOAD_DIR = Path(os.getenv("UPLOAD_DIR", "./uploads")).resolve()


def _valid_signature(content: bytes, ext: str) -> bool:
    if len(content) < 4:
        return False
    if ext == ".pdf":
        return content[:4] == b"%PDF"
    if ext == ".docx":
        return content[:4] == b"PK\x03\x04"
    if ext == ".doc":
        return content[:4] == b"\xd0\xcf\x11\xe0"
    return False


def _sanitize_name(name: str) -> str:
    base = Path(name).name
    return re.sub(r"[^a-zA-Z0-9._-]", "_", base)[:120]


def _validate_url(url: str) -> str:
    cleaned = url.strip()
    if not cleaned:
        return ""
    parsed = urlparse(cleaned)
    if parsed.scheme not in {"http", "https"} or not parsed.netloc:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Portfolio or LinkedIn URL must start with https:// or http://.",
        )
    return cleaned[:300]


@asynccontextmanager
async def lifespan(_app: FastAPI):
    UPLOAD_DIR.mkdir(parents=True, exist_ok=True)
    Base.metadata.create_all(bind=engine)
    yield


app = FastAPI(
    title="Space Robotech Services API",
    version="1.0.0",
    lifespan=lifespan,
)

cors_origins = [
    origin.strip()
    for origin in os.getenv("CORS_ORIGINS", "http://localhost:3000").split(",")
    if origin.strip()
]

app.add_middleware(
    CORSMiddleware,
    allow_origins=cors_origins,
    allow_credentials=False,
    allow_methods=["GET", "POST", "OPTIONS"],
    allow_headers=["Content-Type"],
)


@app.get("/api/health")
def health_check() -> dict[str, str]:
    return {"status": "ok"}


@app.post(
    "/api/contact",
    response_model=SubmissionResponse,
    status_code=status.HTTP_201_CREATED,
)
def submit_contact_enquiry(
    payload: ContactEnquiryCreate,
    db: Session = Depends(get_db),
) -> SubmissionResponse:
    ref_id = f"ENQ-{uuid.uuid4().hex[:8].upper()}"
    record = ContactEnquiry(
        reference_id=ref_id,
        full_name=payload.fullName.strip(),
        email=str(payload.email).strip().lower(),
        phone=payload.phone.strip(),
        subject=payload.subject.strip(),
        message=payload.message.strip(),
    )
    db.add(record)
    db.commit()
    return SubmissionResponse(
        referenceId=ref_id,
        message="Your enquiry has been received by Space Robotech Services.",
    )


@app.post(
    "/api/careers/apply",
    response_model=SubmissionResponse,
    status_code=status.HTTP_201_CREATED,
)
async def submit_career_application(
    roleTitle: str = Form(..., min_length=2, max_length=120),
    fullName: str = Form(..., min_length=2, max_length=120),
    email: str = Form(..., min_length=5, max_length=180),
    phone: str = Form(..., min_length=7, max_length=30),
    portfolioUrl: str = Form(""),
    coverNote: str = Form(..., min_length=20, max_length=3000),
    resume: UploadFile = File(...),
    db: Session = Depends(get_db),
) -> SubmissionResponse:
    if not re.match(r"^[^@\s]+@[^@\s]+\.[^@\s]+$", email.strip()):
        raise HTTPException(status_code=400, detail="Enter a valid email address.")
    if not re.match(r"^[+0-9()\s-]+$", phone.strip()):
        raise HTTPException(status_code=400, detail="Phone number contains invalid characters.")

    safe_url = _validate_url(portfolioUrl)
    ext = Path(resume.filename or "").suffix.lower()
    if ext not in ALLOWED_EXTENSIONS or resume.content_type not in ALLOWED_MIME_TYPES:
        raise HTTPException(
            status_code=400,
            detail="Only PDF, DOC, or DOCX resume files are accepted.",
        )

    content = await resume.read(MAX_RESUME_BYTES + 1)
    if len(content) > MAX_RESUME_BYTES:
        raise HTTPException(status_code=400, detail="Resume file must be 5 MB or smaller.")
    if not _valid_signature(content, ext):
        raise HTTPException(
            status_code=400,
            detail="The uploaded file does not match a valid PDF, DOC, or DOCX signature.",
        )

    stored_name = f"{uuid.uuid4()}{ext}"
    destination = (UPLOAD_DIR / stored_name).resolve()
    if not str(destination).startswith(str(UPLOAD_DIR) + os.sep):
        raise HTTPException(status_code=400, detail="Invalid upload path.")

    destination.write_bytes(content)

    ref_id = f"APP-{uuid.uuid4().hex[:8].upper()}"
    record = CareerApplication(
        reference_id=ref_id,
        role_title=roleTitle.strip(),
        full_name=fullName.strip(),
        email=email.strip().lower(),
        phone=phone.strip(),
        portfolio_url=safe_url,
        cover_note=coverNote.strip(),
        resume_original_name=_sanitize_name(resume.filename or f"resume{ext}"),
        resume_stored_name=stored_name,
        resume_mime_type=resume.content_type or "application/octet-stream",
        resume_size_bytes=len(content),
    )
    db.add(record)
    db.commit()

    return SubmissionResponse(
        referenceId=ref_id,
        message="Your talent profile and resume have been submitted.",
    )
