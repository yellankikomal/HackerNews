import httpx
from sqlalchemy.orm import Session
from datetime import datetime
from database import Article, Image

HN_ALGOLIA_URL = "https://hn.algolia.com/api/v1/search"

async def fetch_and_store_articles(keyword: str, db: Session):
    async with httpx.AsyncClient() as client:
        response = await client.get(f"{HN_ALGOLIA_URL}?query={keyword}")
        if response.status_code != 200:
            return []
        data = response.json()
        
    hits = data.get("hits", [])
    articles_saved = []
    
    for hit in hits:
        article_id = str(hit.get("objectID"))
        # Check if already exists
        existing = db.query(Article).filter(Article.id == article_id).first()
        if not existing:
            # Parse created_at
            created_at_str = hit.get("created_at")
            try:
                created_at = datetime.strptime(created_at_str, "%Y-%m-%dT%H:%M:%SZ")
            except:
                created_at = datetime.utcnow()
                
            new_article = Article(
                id=article_id,
                title=hit.get("title") or "No Title",
                url=hit.get("url"),
                author=hit.get("author") or "Unknown",
                created_at=created_at,
                keyword=keyword,
                points=hit.get("points") or 0,
                num_comments=hit.get("num_comments") or 0
            )
            db.add(new_article)
            articles_saved.append(new_article)
            
    if articles_saved:
        db.commit()
        
    # Return all articles for this keyword
    return db.query(Article).filter(Article.keyword == keyword).all()

def save_image_metadata(db: Session, title: str, source: str, tags: str, file_path: str):
    new_image = Image(
        title=title,
        source=source,
        tags=tags,
        file_path=file_path
    )
    db.add(new_image)
    db.commit()
    db.refresh(new_image)
    return new_image
