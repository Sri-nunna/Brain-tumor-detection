import os
from pathlib import Path

os.environ["DATABASE_URL"] = "sqlite:///./test_auth.db"

from fastapi.testclient import TestClient
from app.database import Base, engine, SessionLocal
from app.main import app


def test_register_user_successfully():
    db_path = Path("test_auth.db")
    if db_path.exists():
        try:
            db_path.unlink()
        except PermissionError:
            pass

    Base.metadata.drop_all(bind=engine)
    Base.metadata.create_all(bind=engine)

    client = TestClient(app)
    payload = {
        "email": "newuser@example.com",
        "username": "newuser",
        "password": "secret123",
        "full_name": "New User",
        "role": "patient",
        "phone": "1234567890",
    }

    response = client.post("/auth/register", json=payload)

    assert response.status_code == 200
    data = response.json()
    assert data["email"] == payload["email"]
    assert data["username"] == payload["username"]

    if db_path.exists():
        try:
            db_path.unlink()
        except PermissionError:
            pass

    session = SessionLocal()
    session.close()
