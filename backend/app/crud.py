
from sqlalchemy.orm import Session
from .schemas import UserCreate, TipCreate
from .models import User, Tip
from .auth.utills import hash_password


def get_user_by_email(db: Session, email: str):
    return db.query(User).filter(User.email == email).first()


def create_user(db: Session, user: UserCreate):
    hash_pw = hash_password(user.password)
    db_user = User(email=user.email,
                   hashed_password=hash_pw)
    db.add(db_user)
    db.commit()
    db.refresh(db_user)
    return db_user


def get_all_tips(db: Session):
    return db.query(Tip).all()


def create_tip(db: Session, tip: TipCreate, user_id: int):
    new_tip = Tip(
        title=tip.title,
        description=tip.description,
        owner_id=user_id
    )
    db.add(new_tip)
    db.commit()
    db.refresh(new_tip)
    return new_tip


def get_user_amount(db):
    return db.query(User).count()
