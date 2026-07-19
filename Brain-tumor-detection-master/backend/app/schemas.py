from pydantic import BaseModel, EmailStr, Field
from typing import Optional, List
from datetime import datetime
from enum import Enum

class UserRole(str, Enum):
    ADMIN = "admin"
    DOCTOR = "doctor"
    PATIENT = "patient"

# Auth Schemas
class UserLogin(BaseModel):
    email: EmailStr
    password: str

class UserRegister(BaseModel):
    email: EmailStr
    username: str
    password: str
    full_name: str
    role: UserRole
    phone: Optional[str] = None

class Token(BaseModel):
    access_token: str
    token_type: str

class TokenData(BaseModel):
    email: Optional[str] = None
    role: Optional[str] = None

# User Schemas
class UserResponse(BaseModel):
    id: int
    email: str
    username: str
    full_name: str
    role: str
    phone: Optional[str]
    created_at: datetime
    is_active: int

    class Config:
        from_attributes = True

class UserUpdate(BaseModel):
    full_name: Optional[str] = None
    phone: Optional[str] = None
    email: Optional[EmailStr] = None

# Patient Schemas
class PatientCreate(BaseModel):
    user_id: int
    doctor_id: Optional[int] = None
    date_of_birth: Optional[datetime] = None
    gender: Optional[str] = None
    blood_group: Optional[str] = None
    medical_history: Optional[str] = None

class PatientResponse(BaseModel):
    id: int
    user: UserResponse
    doctor: Optional[UserResponse]
    date_of_birth: Optional[datetime]
    gender: Optional[str]
    blood_group: Optional[str]
    medical_history: Optional[str]
    created_at: datetime

    class Config:
        from_attributes = True

# Scan Schemas
class ScanResponse(BaseModel):
    id: int
    patient_id: int
    image_path: str
    uploaded_at: datetime
    uploaded_by: int

    class Config:
        from_attributes = True

# Prediction Schemas
class PredictionResponse(BaseModel):
    id: int
    scan_id: int
    predicted_class: str
    confidence_glioma: float
    confidence_meningioma: float
    confidence_notumor: float
    confidence_pituitary: float
    created_at: datetime

    class Config:
        from_attributes = True

class PredictionResult(BaseModel):
    predicted_class: str
    probabilities: dict