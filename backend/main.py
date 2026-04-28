from fastapi import FastAPI, Depends, File, UploadFile, Form, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from fastapi.staticfiles import StaticFiles
from sqlalchemy.orm import Session
import os
import shutil
from typing import List

from database import engine, Base, SessionLocal, Article, Image
import schemas
import services

# Create database tables
Base.metadata.create_all(bind=engine)

app = FastAPI(title="Content Tracker API")

# Ensure uploads directory exists
UPLOAD_DIR = "uploads"
os.makedirs(UPLOAD_DIR, exist_ok=True)

# Mount static files for images
app.mount("/uploads", StaticFiles(directory=UPLOAD_DIR), name="uploads")

# CORS setup for frontend
# Get frontend URL from environment variable, default to localhost for development
FRONTEND_URL = os.environ.get("FRONTEND_URL", "http://localhost:5173")

app.add_middleware(
    CORSMiddleware,
    allow_origins=[FRONTEND_URL], # In production, replace with frontend URL
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Dependency to get DB session
def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()

@app.get("/search", response_model=List[schemas.Article])
async def search_articles(keyword: str, db: Session = Depends(get_db)):
    if not keyword:
        raise HTTPException(status_code=400, detail="Keyword is required")
    articles = await services.fetch_and_store_articles(keyword, db)
    return articles

@app.get("/articles", response_model=List[schemas.Article])
def get_articles(db: Session = Depends(get_db)):
    return db.query(Article).order_by(Article.created_at.desc()).all()

@app.post("/upload-image", response_model=schemas.Image)
async def upload_image(
    title: str = Form(...),
    source: str = Form(...),
    tags: str = Form(...),
    file: UploadFile = File(...),
    db: Session = Depends(get_db)
):
    file_location = f"{UPLOAD_DIR}/{file.filename}"
    with open(file_location, "wb") as buffer:
        shutil.copyfileobj(file.file, buffer)
        
    image_metadata = services.save_image_metadata(db, title, source, tags, file_location)
    return image_metadata

@app.get("/images", response_model=List[schemas.Image])
def get_images(db: Session = Depends(get_db)):
    return db.query(Image).order_by(Image.uploaded_at.desc()).all()
