from pydantic import BaseModel
from datetime import datetime
from typing import Optional, List

class ArticleBase(BaseModel):
    id: str
    title: str
    url: Optional[str] = None
    author: str
    created_at: datetime
    keyword: str
    points: int = 0
    num_comments: int = 0

class ArticleCreate(ArticleBase):
    pass

class Article(ArticleBase):
    class Config:
        from_attributes = True

class ImageBase(BaseModel):
    title: str
    source: str
    tags: str

class ImageCreate(ImageBase):
    pass

class Image(ImageBase):
    id: int
    file_path: str
    uploaded_at: datetime

    class Config:
        from_attributes = True
