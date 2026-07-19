from fastapi import APIRouter, Depends, HTTPException, UploadFile, File, status
from sqlalchemy.orm import Session
from datetime import datetime
import os
import shutil
from .. import models, schemas, auth
from ..database import get_db
from ..ml_model import get_model

router = APIRouter(prefix="/predictions", tags=["Predictions"])

UPLOAD_DIR = "uploads"
os.makedirs(UPLOAD_DIR, exist_ok=True)

@router.post("/upload")
async def upload_scan(
    file: UploadFile = File(...),
    patient_id: int = None,
    current_user: models.User = Depends(auth.get_current_active_user),
    db: Session = Depends(get_db)
):
    # Validate file type
    if not file.content_type.startswith("image/"):
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="File must be an image"
        )

    # Validate patient if provided
    if patient_id:
        patient = db.query(models.Patient).filter(models.Patient.id == patient_id).first()
        if not patient:
            raise HTTPException(
                status_code=status.HTTP_404_NOT_FOUND,
                detail="Patient not found"
            )
        # Check if current user is the patient or their doctor or admin
        if (current_user.role.value == "patient" and patient.user_id != current_user.id) and \
           (current_user.role.value == "doctor" and patient.doctor_id != current_user.id) and \
           current_user.role.value != "admin":
            raise HTTPException(
                status_code=status.HTTP_403_FORBIDDEN,
                detail="Not authorized to upload scans for this patient"
            )

    # Save file
    timestamp = datetime.now().strftime("%Y%m%d_%H%M%S")
    filename = f"{timestamp}_{file.filename}"
    file_path = os.path.join(UPLOAD_DIR, filename)
    
    with open(file_path, "wb") as buffer:
        shutil.copyfileobj(file.file, buffer)

    # If no patient_id provided, try to get patient for current user
    if not patient_id and current_user.role.value == "patient":
        patient = db.query(models.Patient).filter(models.Patient.user_id == current_user.id).first()
        if patient:
            patient_id = patient.id

    # Create scan record
    scan = models.Scan(
        patient_id=patient_id,
        image_path=file_path,
        uploaded_by=current_user.id
    )
    db.add(scan)
    db.commit()
    db.refresh(scan)

    return {"scan_id": scan.id, "message": "Scan uploaded successfully"}

@router.post("/predict/{scan_id}")
async def predict_scan(
    scan_id: int,
    current_user: models.User = Depends(auth.get_current_active_user),
    db: Session = Depends(get_db)
):
    # Get scan
    scan = db.query(models.Scan).filter(models.Scan.id == scan_id).first()
    if not scan:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Scan not found"
        )

    # Check authorization
    patient = db.query(models.Patient).filter(models.Patient.id == scan.patient_id).first()
    if not patient:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Patient not found"
        )

    if (current_user.role.value == "patient" and patient.user_id != current_user.id) and \
       (current_user.role.value == "doctor" and patient.doctor_id != current_user.id) and \
       current_user.role.value != "admin":
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="Not authorized to predict on this scan"
        )

    # Load image and predict
    with open(scan.image_path, "rb") as f:
        image_data = f.read()

    model = get_model()
    if hasattr(model, "reason"):
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"Prediction failed: {model.reason}"
        )

    try:
        result = model.predict(image_data)
    except Exception as exc:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"Prediction failed: {exc}"
        ) from exc

    # Save prediction
    prediction = models.Prediction(
        scan_id=scan_id,
        user_id=current_user.id,
        predicted_class=result["predicted_class"],
        confidence_glioma=result["probabilities"]["glioma"],
        confidence_meningioma=result["probabilities"]["meningioma"],
        confidence_notumor=result["probabilities"]["notumor"],
        confidence_pituitary=result["probabilities"]["pituitary"]
    )
    db.add(prediction)
    db.commit()
    db.refresh(prediction)

    return {
        "prediction_id": prediction.id,
        "predicted_class": result["predicted_class"],
        "probabilities": result["probabilities"],
        "confidence": result["confidence"]
    }

@router.get("/results/{patient_id}")
def get_patient_results(
    patient_id: int,
    current_user: models.User = Depends(auth.get_current_active_user),
    db: Session = Depends(get_db)
):
    # Check authorization
    patient = db.query(models.Patient).filter(models.Patient.id == patient_id).first()
    if not patient:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Patient not found"
        )

    if (current_user.role.value == "patient" and patient.user_id != current_user.id) and \
       (current_user.role.value == "doctor" and patient.doctor_id != current_user.id) and \
       current_user.role.value != "admin":
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="Not authorized to view these results"
        )

    results = db.query(
        models.Prediction,
        models.Scan
    ).join(
        models.Scan,
        models.Prediction.scan_id == models.Scan.id
    ).filter(
        models.Scan.patient_id == patient_id
    ).order_by(
        models.Prediction.created_at.desc()
    ).all()

    return [
        {
            "prediction_id": pred.id,
            "scan_id": scan.id,
            "image_path": scan.image_path,
            "predicted_class": pred.predicted_class,
            "probabilities": {
                "glioma": pred.confidence_glioma,
                "meningioma": pred.confidence_meningioma,
                "notumor": pred.confidence_notumor,
                "pituitary": pred.confidence_pituitary
            },
            "created_at": pred.created_at
        }
        for pred, scan in results
    ]

@router.get("/my-results")
def get_my_results(
    current_user: models.User = Depends(auth.get_current_active_user),
    db: Session = Depends(get_db)
):
    if current_user.role.value != "patient":
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="Only patients can access their own results"
        )

    patient = db.query(models.Patient).filter(models.Patient.user_id == current_user.id).first()
    if not patient:
        return []

    results = db.query(
        models.Prediction,
        models.Scan
    ).join(
        models.Scan,
        models.Prediction.scan_id == models.Scan.id
    ).filter(
        models.Scan.patient_id == patient.id
    ).order_by(
        models.Prediction.created_at.desc()
    ).all()

    return [
        {
            "prediction_id": pred.id,
            "scan_id": scan.id,
            "image_path": scan.image_path,
            "predicted_class": pred.predicted_class,
            "probabilities": {
                "glioma": pred.confidence_glioma,
                "meningioma": pred.confidence_meningioma,
                "notumor": pred.confidence_notumor,
                "pituitary": pred.confidence_pituitary
            },
            "created_at": pred.created_at
        }
        for pred, scan in results
    ]