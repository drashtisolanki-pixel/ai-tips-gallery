

from passlib.context import CryptContext
from jose import jwt
from datetime import datetime, timedelta
from fastapi import HTTPException

SECRET_KEY = "SECRET123"
ALGORITHM = "HS256"

pwd_context = CryptContext(schemes=["argon2"], deprecated="auto")


MAX_PASSWORD_LENGTH = 72
ACCESS_TOKEN_EXPIRE_MINUTES = 60 * 24


def hash_password(password: str) -> str:
    password = password.encode("utf-8")
    return pwd_context.hash(password)


def verify_password(plain: str, hashed: str) -> bool:
    return pwd_context.verify(plain, hashed)


# def create_token(user_id: int):
#     payload = {
#         "sub": str(user_id),
#         "exp": datetime.utcnow() + timedelta(hours=1)
#     }
#     return jwt.encode(payload, SECRET_KEY, algorithm=ALGORITHM)


def create_token(data: dict) -> str:
    to_encode = data.copy()
    expire = datetime.utcnow() + timedelta(minutes=ACCESS_TOKEN_EXPIRE_MINUTES)
    to_encode.update({"exp": expire})
    return jwt.encode(to_encode, SECRET_KEY, algorithm=ALGORITHM)
    # data["exp"] = datetime.utcnow() + timedelta(days=1)
    # return jwt.encode(data, SECRET_KEY, algorithm=ALGORITHM)
