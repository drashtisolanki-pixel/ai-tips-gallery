from contextvars import Token
from fastapi import APIRouter, Depends, HTTPException
from fastapi.security import OAuth2PasswordRequestForm

from app.models import User
from ..schemas import UserCreate, UserOut, TokenResponse, UserLogin
from ..database import SessionLocal
from ..crud import get_user_by_email, create_user
from ..auth.utills import hash_password, verify_password, create_token
from sqlalchemy.orm import Session
from ..database import get_db

router = APIRouter(prefix="/auth", tags=["Auth"])


# @router.post("/signup", response_model=UserOut)
# def signup(user: UserCreate):
#     db = SessionLocal()
#     if get_user_by_email(db, user.email):
#         raise HTTPException(status_code=400, detail="Email already exists")
#     return create_user(db, user)


# @router.post("/login", response_model=Token)
# def login(user: UserCreate, db: Session = Depends(get_db)):
#     db_user = get_user_by_email(db, user.email)

#     if not db_user:
#         return {"error": "user not found"}

#     if not verify_password(user.password, db_user.hashed_password):
#         return {"error": "wrong password"}

#     return {"message": "login success"}


@router.get("/count")
def user_count(db: Session = Depends(get_db)):
    return {"total_users": db.query(User).count()}


@router.post("/register")
def register(user: UserCreate, db: Session = Depends(get_db)):
    if get_user_by_email(db, user.email):
        raise HTTPException(status_code=404, detail="Email Alredy exsists")

    new_user = User(
        email=user.email,
        hashed_password=hash_password(user.password),
        role="user"
    )
    db.add(new_user)
    db.commit()
    return {"message": "Registered successfully"}


@router.post("/login", response_model=TokenResponse)
def login(form_data: OAuth2PasswordRequestForm = Depends(), db: Session = Depends(get_db)):
    user = db.query(User).filter(User.email == form_data.username).first()

    if not user or not verify_password(form_data.password, user.hashed_password):
        raise HTTPException(status_code=401, detail="Invalid credentials")

    token = create_token({
        "user_id": user.id,
        "role": user.role
    })

    return {
        "access_token": token,
        "token_type": "bearer"
    }
