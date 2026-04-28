from sqlalchemy import create_engine, Column, Integer, String, DateTime
from sqlalchemy.orm import declarative_base, sessionmaker
from datetime import datetime

DATABASE_URL = "sqlite:///./content_tracker.db"

engine = create_engine(DATABASE_URL, connect_args={"check_same_thread": False})
SessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)
Base = declarative_base()

class Article(Base):
    __tablename__ = "articles"

    id = Column(String, primary_key=True, index=True) # objectID from Algolia
    title = Column(String, index=True)
    url = Column(String, nullable=True)
    author = Column(String, index=True)
    created_at = Column(DateTime)
    keyword = Column(String, index=True)
    points = Column(Integer, default=0)
    num_comments = Column(Integer, default=0)

class Image(Base):
    __tablename__ = "images"

    id = Column(Integer, primary_key=True, index=True, autoincrement=True)
    title = Column(String, index=True)
    source = Column(String)
    tags = Column(String) # Comma-separated tags
    file_path = Column(String)
    uploaded_at = Column(DateTime, default=datetime.utcnow)
