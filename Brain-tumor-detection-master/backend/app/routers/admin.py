from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from typing import List
from .. import models, schemas, auth
from ..database import get_db

router = APIRouter(prefix="/admin", tags=["Admin"])

@router.get("/users", response_model=List[schemas.UserResponse])
def get_all_users(
    current_user: models.User = Depends(auth.role_required(["admin"])),
    db: Session = Depends(get_db)
):
    return db.query(models.User).all()

@router.get("/users/{user_id}", response_model=schemas.UserResponse)
def get_user(
    user_id: int,
    current_user: models.User = Depends(auth.role_required(["admin"])),
    db: Session = Depends(get_db)
):
    user = db.query(models.User).filter(models.User.id == user_id).first()
    if not user:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="User not found"
        )
    return user

@router.put("/users/{user_id}/toggle-active")
def toggle_user_active(
    user_id: int,
    current_user: models.User = Depends(auth.role_required(["admin"])),
    db: Session = Depends(get_db)
):
    user = db.query(models.User).filter(models.User.id == user_id).first()
    if not user:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="User not found"
        )
    if user.id == current_user.id:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Cannot deactivate yourself"
        )
    
    user.is_active = not user.is_active
    db.commit()
    return {"message": f"User {'activated' if user.is_active else 'deactivated'} successfully"}

@router.get("/stats")
def get_stats(
    current_user: models.User = Depends(auth.role_required(["admin"])),
    db: Session = Depends(get_db)
):
    total_users = db.query(models.User).count()
    total_patients = db.query(models.Patient).count()
    total_scans = db.query(models.Scan).count()
    total_predictions = db.query(models.Prediction).count()
    
    # Count by role
    role_counts = {}
    for role in ["admin", "doctor", "patient"]:
        role_counts[role] = db.query(models.User).filter(models.User.role == role).count()

    return {
        "total_users": total_users,
        "total_patients": total_patients,
        "total_scans": total_scans,
        "total_predictions": total_predictions,
        "role_counts": role_counts
    }