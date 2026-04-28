# Content Tracker

A full-stack web application that aggregates Hacker News articles and lets you build a personal image gallery, all stored locally on your machine.

## Features

- **Keyword Search**: Search Hacker News articles by keyword and cache them locally
- **Stored Articles**: Browse all cached articles without internet dependency
- **Image Upload & Gallery**: Upload images with metadata (title, source, tags) and view them in a gallery

## Tech Stack

### Backend
- **FastAPI** — Modern async Python web framework
- **Uvicorn** — ASGI server for running FastAPI
- **SQLAlchemy** — ORM for database management
- **SQLite** — Lightweight local database
- **httpx** — Async HTTP client for API calls
- **Python 3.13**

### Frontend
- **React 18** — UI library
- **Vite** — Fast build tool and dev server
- **Vanilla CSS** — Styling
- **Node.js**

## Project Structure

```
Hackernews/
├── backend/
│   ├── main.py              # FastAPI routes and endpoints
│   ├── database.py          # SQLAlchemy models (Article, Image)
│   ├── schemas.py           # Pydantic validation schemas
│   ├── services.py          # Business logic (fetch articles, save metadata)
│   ├── requirements.txt      # Python dependencies
│   └── uploads/             # Local image storage
│
├── frontend/
│   ├── src/
│   │   ├── App.jsx          # Main component (tab router)
│   │   ├── api.js           # API client
│   │   ├── main.jsx         # React entry point
│   │   ├── index.css        # Global styles
│   │   └── components/
│   │       ├── Tabs.jsx              # Tab navigation
│   │       ├── KeywordSearch.jsx     # Article search form
│   │       ├── StoredArticles.jsx    # Cached articles view
│   │       ├── ImageUpload.jsx       # Image upload form & gallery
│   │       └── Card.jsx              # Reusable card component
│   ├── package.json
│   ├── vite.config.js
│   └── index.html
│
└── README.md
```

## How It Works

### Article Search Flow
1. User enters a keyword in the search tab
2. Frontend sends `GET /search?keyword=python` to backend
3. Backend queries Hacker News Algolia API
4. Results are saved to SQLite database
5. Frontend displays articles from the response

### Image Upload Flow
1. User selects an image file and enters metadata (title, source, tags)
2. Frontend sends multipart POST to `/upload-image`
3. Backend writes file to `uploads/` folder
4. Metadata is stored in SQLite
5. Frontend reloads gallery from `GET /images`
6. Images are displayed as cards with their metadata

## Setup & Installation

### Prerequisites
- Python 3.11+ (project uses 3.13)
- Node.js 18+ and npm

### Backend Setup

```bash
cd backend
pip install -r requirements.txt
uvicorn main:app --reload --port 8002
```

The backend will start at `http://127.0.0.1:8002`

**Endpoints:**
- `GET /search?keyword=<keyword>` — Search articles by keyword
- `GET /articles` — Get all cached articles
- `POST /upload-image` — Upload an image with metadata
- `GET /images` — Get all uploaded images
- `GET /docs` — Swagger API documentation

### Frontend Setup

```bash
cd frontend
npm install
npm run dev
```

The frontend will start at `http://localhost:5173` (or another port if 5173 is in use)

## Usage

1. **Start the backend** (if not already running)
   ```bash
   cd backend
   uvicorn main:app --reload --port 8002
   ```

2. **Start the frontend** (in a new terminal)
   ```bash
   cd frontend
   npm run dev
   ```

3. **Open the app**
   - Navigate to `http://localhost:5173` (or the port shown in terminal)

4. **Search for Articles**
   - Go to "Keyword Search" tab
   - Enter a keyword (e.g., "Python", "AI", "JavaScript")
   - View results and they'll be cached automatically

5. **Browse Cached Articles**
   - Go to "Stored Articles" tab
   - Search/filter articles by title, author, or keyword
   - View article metadata (points, comments, date)

6. **Upload & View Images**
   - Go to "Image Upload" tab
   - Select an image file
   - Enter title, source/photographer, and tags
   - Click "Upload to Gallery"
   - View your images in the gallery below

## API Documentation

### POST /upload-image
**Form Data:**
- `file` (UploadFile) — Image file
- `title` (str) — Image title
- `source` (str) — Photographer/source
- `tags` (str) — Comma-separated tags

**Response:**
```json
{
  "id": 1,
  "title": "Mountain Vista",
  "source": "John Doe",
  "tags": "nature, landscape, sunset",
  "file_path": "uploads/image.jpg",
  "uploaded_at": "2025-04-28T10:30:00"
}
```

### GET /images
**Response:**
```json
[
  {
    "id": 1,
    "title": "Mountain Vista",
    "source": "John Doe",
    "tags": "nature, landscape",
    "file_path": "uploads/image.jpg",
    "uploaded_at": "2025-04-28T10:30:00"
  }
]
```

### GET /search
**Query Parameters:**
- `keyword` (str) — Search term

**Response:**
```json
[
  {
    "id": "123456",
    "title": "Article Title",
    "url": "https://news.ycombinator.com/...",
    "author": "username",
    "created_at": "2025-04-28T10:30:00",
    "keyword": "python",
    "points": 500,
    "num_comments": 45
  }
]
```

## Key Design Decisions

- **Local Storage**: All data (articles, images) is stored locally. No cloud dependency.
- **Async Backend**: FastAPI's async support prevents blocking when fetching from Hacker News API.
- **Pydantic Validation**: All requests are validated automatically; bad data is rejected with 422 errors.
- **Separation of Concerns**: Frontend is a pure React SPA; backend is a stateless REST API.
- **CORS Enabled**: Frontend and backend can run on different ports during development.

## Database Schema

### Articles Table
```
id (String, PK) — Hacker News objectID
title (String)
url (String, optional)
author (String)
created_at (DateTime)
keyword (String)
points (Integer)
num_comments (Integer)
```

### Images Table
```
id (Integer, PK, auto-increment)
title (String)
source (String)
tags (String) — Comma-separated
file_path (String) — Path to uploaded file
uploaded_at (DateTime)
```

## Development Notes

- Backend runs on port **8002** (hardcoded in frontend API client)
- Frontend API base URL: `http://127.0.0.1:8002`
- Database file: `backend/content_tracker.db` (created automatically)
- Uploaded images are stored in: `backend/uploads/`
- Hot reload is enabled for both frontend and backend during development

## Production Considerations

- Replace `allow_origins=["*"]` in [backend/main.py](backend/main.py) with your actual frontend domain
- Use a production database (PostgreSQL) instead of SQLite
- Store images in cloud storage (S3, Azure Blob) instead of local filesystem
- Set up proper error handling and logging
- Add authentication and rate limiting

## License

MIT

## Author

Created as a learning project to demonstrate full-stack development with FastAPI and React.
