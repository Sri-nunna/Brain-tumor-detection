from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from typing import List
from .. import models, schemas, auth
from ..database import get_db

router = APIRouter(prefix="/doctors", tags=["Doctors"])

@router.get("/patients", response_model=List[schemas.PatientResponse])
def get_my_patients(
    current_user: models.User = Depends(auth.role_required(["doctor"])),
    db: Session = Depends(get_db)
):
    patients = db.query(models.Patient).filter(
        models.Patient.doctor_id == current_user.id
    ).all()
    return patients

@router.get("/patients/{patient_id}", response_model=schemas.PatientResponse)
def get_my_patient(
    patient_id: int,
    current_user: models.User = Depends(auth.role_required(["doctor"])),
    db: Session = Depends(get_db)
):
    patient = db.query(models.Patient).filter(
        models.Patient.id == patient_id,
        models.Patient.doctor_id == current_user.id
    ).first()
    if not patient:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Patient not found or not assigned to you"
        )
    return patient

@router.post("/patients/{patient_id}/assign")
def assign_patient(
    patient_id: int,
    current_user: models.User = Depends(auth.role_required(["doctor"])),
    db: Session = Depends(get_db)
):
    patient = db.query(models.Patient).filter(models.Patient.id == patient_id).first()
    if not patient:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Patient not found"
        )
    
    patient.doctor_id = current_user.id
    db.commit()
    return {"message": "Patient assigned successfully"}