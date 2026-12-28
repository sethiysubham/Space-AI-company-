"""Pydantic v2 request and response schemas."""

import re

from pydantic import BaseModel, EmailStr, Field, field_validator


class ContactEnquiryCreate(BaseModel):
    fullName: str = Field(min_length=2, max_length=120)
    email: EmailStr
    phone: str = Field(min_length=7, max_length=30)
    subject: str = Field(min_length=3, max_length=160)
    message: str = Field(min_length=15, max_length=4000)

    @field_validator("phone")
    @classmethod
    def validate_phone(cls, value: str) -> str:
        cleaned = value.strip()
        if not re.match(r"^[+0-9()\s-]+$", cleaned):
            raise ValueError("Phone number contains invalid characters.")
        return cleaned


class SubmissionResponse(BaseModel):
    ok: bool = True
    referenceId: str
    message: str
