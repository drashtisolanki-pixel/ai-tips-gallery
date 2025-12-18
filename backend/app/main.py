from fastapi import FastAPI
from .database import Base, engine
from .auth.router import router as auth_router
from .tips.router import router as tips_router
from fastapi.middleware.cors import CORSMiddleware


Base.metadata.create_all(bind=engine)
app = FastAPI(title="AI-Tips Gallary System ")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


app.include_router(auth_router)
app.include_router(tips_router)
