from fastapi import APIRouter, Depends, HTTPException, status
from fastapi.security import OAuth2PasswordBearer
from sqlalchemy.orm import Session
from jose import jwt

from ..database import get_db
from ..schemas import TipCreate, TipOut
from ..crud import create_tip as create_tip_crud, get_all_tips

router = APIRouter(prefix="/tips", tags=["Tips"])

oauth2_scheme = OAuth2PasswordBearer(tokenUrl="/auth/login")


SECRET_KEY = "SECRET123"
ALGORITHM = "HS256"


def admin_only(token: str = Depends(oauth2_scheme)):
    try:
        payload = jwt.decode(token, SECRET_KEY, algorithms=[ALGORITHM])
        if payload.get("role") != "admin":
            raise HTTPException(status_code=403, detail="Admin only")
        return payload.get("user_id")
    except Exception:
        raise HTTPException(status_code=401, detail="Invalid token")


@router.get("/public", response_model=list[TipOut])
def public_tips(db: Session = Depends(get_db)):
    return get_all_tips(db)


@router.get("/public/pages")
def public_tips(
    page: int = 1,
    limit: int = 6,
    search: str = "",
    db: Session = Depends(get_db)
):
    q = db.query(Tip)
    if search:
        q = q.filter(Tip.title.ilike(f"%{search}"))
        return q.offset((page-1) * limit).limit(limit).all


@router.post("/", response_model=TipOut)
def create_tip_route(
    tip: TipCreate,
    db: Session = Depends(get_db),
    user_id: int = Depends(admin_only)
):

    return create_tip_crud(db, tip, user_id=user_id)
