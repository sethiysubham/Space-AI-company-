"""ORM models for Space Robotech Services contact enquiries and career applications."""

import uuid
from datetime import datetime, timezone

from sqlalchemy import DateTime, Integer, String, Text
from sqlalchemy.orm import Mapped, mapped_column

from database import Base


class ContactEnquiry(Base):
    __tablename__ = "contact_enquiries"

    id: Mapped[str] = mapped_column(
        String(36), primary_key=True, default=lambda: str(uuid.uuid4())
    )
    reference_id: Mapped[str] = mapped_column(String(24), unique=True, index=True)
    full_name: Mapped[str] = mapped_column(String(120), nullable=False)
    email: Mapped[str] = mapped_column(String(180), nullable=False, index=True)
    phone: Mapped[str] = mapped_column(String(30), nullable=False)
    subject: Mapped[str] = mapped_column(String(160), nullable=False)
    message: Mapped[str] = mapped_column(Text, nullable=False)
    submitted_at: Mapped[datetime] = mapped_column(
        DateTime(timezone=True),
        default=lambda: datetime.now(timezone.utc),
        nullable=False,
    )


class CareerApplication(Base):
    __tablename__ = "career_applications"

    id: Mapped[str] = mapped_column(
        String(36), primary_key=True, default=lambda: str(uuid.uuid4())
    )
    reference_id: Mapped[str] = mapped_column(String(24), unique=True, index=True)
    role_title: Mapped[str] = mapped_column(String(120), nullable=False)
    full_name: Mapped[str] = mapped_column(String(120), nullable=False)
    email: Mapped[str] = mapped_column(String(180), nullable=False, index=True)
    phone: Mapped[str] = mapped_column(String(30), nullable=False)
    portfolio_url: Mapped[str] = mapped_column(String(300), default="", nullable=False)
    cover_note: Mapped[str] = mapped_column(Text, nullable=False)
    resume_original_name: Mapped[str] = mapped_column(String(160), nullable=False)
    resume_stored_name: Mapped[str] = mapped_column(String(120), nullable=False, unique=True)
    resume_mime_type: Mapped[str] = mapped_column(String(120), nullable=False)
    resume_size_bytes: Mapped[int] = mapped_column(Integer, nullable=False)
    submitted_at: Mapped[datetime] = mapped_column(
        DateTime(timezone=True),
        default=lambda: datetime.now(timezone.utc),
        nullable=False,
    )
