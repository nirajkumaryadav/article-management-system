# BeyondChats Full-Stack Assignment

> **Assignment:** Article Management & AI Enhancement System  
> **Tech Stack:** Laravel (PHP), NodeJS, React, OpenAI GPT-4

---

## Project Overview

This project demonstrates a complete full-stack application that:

1. **Scrapes** articles from BeyondChats blog
2. **Stores** them in a database via Laravel API
3. **Searches** Google for similar content
4. **Rewrites** articles using AI (LLM) based on top-ranking content

---

## Table of Contents

- [Quick Start](#-quick-start)
- [Architecture](#-architecture)
- [Features Implemented](#-features-implemented)
- [Phase 1: Laravel Backend](#phase-1-laravel-backend)
- [Phase 2: NodeJS Script](#phase-2-nodejs-script)
- [Phase 3: React Frontend](#phase-3-react-frontend)
- [API Documentation](#-api-documentation)
- [Deployment](#-deployment)
- [Design Decisions](#-design-decisions)
- [Future Enhancements](#-future-enhancements)

---

## Quick Start

### Prerequisites

- PHP 8.1+
- Node.js 16+
- Composer (for PHP dependencies)
- npm (for Node dependencies)

### Installation & Setup

```bash
# 1. Clone the repository
git clone <your-repo-url>
cd beyondchats-assignment

# 2. Set up Laravel Backend
cd laravel-backend
composer install
php artisan                    # Seeds database with articles
php -S localhost:8000 -t public    # Start API server

# 3. Set up NodeJS Script (in new terminal)
cd ../nodejs-script
npm install
cp .env.example .env          # Optional: Add OpenAI API key
npm start                      # Runs article update pipeline

# 4. Set up React Frontend (in new terminal)
cd ../react-frontend
npm install
npm start                      # Opens at http://localhost:3000
```

### Testing the Complete Flow

1. **Laravel API** running at `http://localhost:8000`
2. **React App** running at `http://localhost:3000`
3. View original articles in the React UI
4. Run `npm start` in nodejs-script to create updated versions
5. Refresh React app to see both original and updated articles
6. Click "Compare" to see side-by-side view

---

## Architecture

### System Architecture Diagram

```
┌─────────────────────────────────────────────────────────────────┐
│                     BeyondChats Blog                             │
│                  (https://beyondchats.com/blogs/)                │
└───────────────────────────┬─────────────────────────────────────┘
                            │ Web Scraping
                            │ (Phase 1)
                            ▼
┌─────────────────────────────────────────────────────────────────┐
│                   Laravel Backend (PHP)                          │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐          │
│  │   Scraper    │  │  SQLite DB   │  │  REST API    │          │
│  │   (Guzzle)   │─▶│  (Articles)  │◀─│  (CRUD)      │          │
│  └──────────────┘  └──────────────┘  └──────┬───────┘          │
│                                              │                   │
└──────────────────────────────────────────────┼───────────────────┘
                                               │ HTTP Requests
                                               │
                    ┌──────────────────────────┼──────────────────┐
                    │                          │                  │
                    ▼                          ▼                  ▼
        ┌───────────────────┐      ┌──────────────────┐  ┌──────────────┐
        │  NodeJS Script    │      │  React Frontend  │  │  Mobile App  │
        │  (Phase 2)        │      │  (Phase 3)       │  │  (Future)    │
        │                   │      │                  │  └──────────────┘
        │  ┌─────────────┐  │      │  ┌────────────┐ │
        │  │Fetch Article│  │      │  │Article Grid│ │
        │  └──────┬──────┘  │      │  ├────────────┤ │
        │         ▼          │      │  │Detail View │ │
        │  ┌─────────────┐  │      │  ├────────────┤ │
        │  │Google Search│  │      │  │Comparison  │ │
        │  └──────┬──────┘  │      │  └────────────┘ │
        │         ▼          │      └──────────────────┘
        │  ┌─────────────┐  │
        │  │Scrape Top 2 │  │
        │  │  Results    │  │
        │  └──────┬──────┘  │
        │         ▼          │
        │  ┌─────────────┐  │
        │  │ OpenAI GPT-4│  │      ┌─────────────────┐
        │  │  Rewrite    │◀─┼──────│  LLM Provider   │
        │  └──────┬──────┘  │      │  (OpenAI API)   │
        │         ▼          │      └─────────────────┘
        │  ┌─────────────┐  │
        │  │Publish Back │  │
        │  │  to API     │  │
        │  └─────────────┘  │
        └───────────────────┘
```

### Data Flow

1. **Scraping Phase** (Manual/Scheduled)

   - Scraper fetches BeyondChats blog last page
   - Extracts 5 oldest articles
   - Stores in SQLite database

2. **Update Phase** (On-Demand)

   - NodeJS script fetches latest original article
   - Searches Google for article title
   - Scrapes top 2 competing articles
   - Sends to LLM for rewriting
   - Publishes updated version with references

3. **Display Phase** (Real-Time)
   - React app fetches all articles
   - Shows original and updated side-by-side
   - Provides comparison view

---

## Features Implemented

### Phase 1: Laravel Backend (100% Complete)

- ✅ Web scraper for BeyondChats blog
- ✅ SQLite database with migrations
- ✅ Article model with relationships
- ✅ Full CRUD REST API
  - `GET /api/articles` - List all
  - `GET /api/articles/latest` - Get latest original
  - `GET /api/articles/{id}` - Get single
  - `POST /api/articles` - Create
  - `PUT /api/articles/{id}` - Update
  - `DELETE /api/articles/{id}` - Delete
- ✅ CORS support for frontend
- ✅ Error handling and validation
- ✅ Seeder command for initial data

### Phase 2: NodeJS Script (100% Complete)

- ✅ Automated article update pipeline
- ✅ Google search integration
- ✅ Web content scraping (Cheerio)
- ✅ OpenAI GPT-4 integration
- ✅ Fallback mock mode (no API key required)
- ✅ Reference citation management
- ✅ Article publishing via API
- ✅ Comprehensive logging
- ✅ Error handling with graceful degradation

### Phase 3: React Frontend (100% Complete)

- ✅ Responsive article grid layout
- ✅ Statistics dashboard
- ✅ Article detail view
- ✅ Side-by-side comparison view
- ✅ Original vs Updated indicators
- ✅ Reference citations display
- ✅ Mobile-friendly design
- ✅ Professional UI/UX
- ✅ Loading states and error handling
- ✅ Navigation between views

---

## Phase 1: Laravel Backend

### Tech Stack

- **PHP 8.1+** with SQLite
- **Guzzle** for HTTP requests
- **Symfony DomCrawler** for HTML parsing

### Key Files

```
laravel-backend/
├── scraper.php                 # BeyondChats blog scraper
├── artisan                     # Database seeder
├── app/
│   ├── Models/Article.php      # Article model
│   └── Controllers/
│       └── ArticleController.php
├── config/database.php         # DB connection
├── database/
│   ├── schema.sql             # Database schema
│   └── database.sqlite        # SQLite database
└── public/index.php           # API router
```

### Database Schema

```sql
CREATE TABLE articles (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    title TEXT NOT NULL,
    url TEXT,
    excerpt TEXT,
    content TEXT,
    original_article_id INTEGER,     -- Links updated to original
    references TEXT,                 -- JSON array of sources
    is_updated INTEGER DEFAULT 0,    -- 0=original, 1=updated
    created_at DATETIME,
    updated_at DATETIME
);
```

### Running Locally

```bash
cd laravel-backend
composer install
php artisan                      # Seed database
php -S localhost:8000 -t public  # Start server
```

---

## Phase 2: NodeJS Script

### Tech Stack

- **Node.js 16+**
- **Axios** for HTTP requests
- **Cheerio** for HTML parsing
- **OpenAI SDK** for GPT-4

### Key Files

```
nodejs-script/
├── index.js              # Main pipeline orchestrator
├── googleScraper.js      # Google search & web scraping
├── articleRewriter.js    # LLM integration
└── .env.example          # Configuration template
```

### Workflow

1. Fetch latest article from API
2. Search Google for title
3. Scrape top 2 results
4. Generate LLM prompt with references
5. Rewrite article matching top-ranking style
6. Add reference citations
7. Publish updated version

### Mock Mode

Works without OpenAI API key using simulated data - perfect for testing!

### Running Locally

```bash
cd nodejs-script
npm install
cp .env.example .env
# Optional: Add OPENAI_API_KEY to .env
npm start
```

---

## Phase 3: React Frontend

### Tech Stack

- **React 18**
- **Axios** for API calls
- **CSS3** with CSS Variables
- **Responsive Grid Layout**

### Key Components

```
react-frontend/src/
├── App.js                      # Main app logic
├── components/
│   ├── ArticleCard.js         # Grid item
│   ├── ArticleDetail.js       # Full article view
│   └── ComparisonView.js      # Side-by-side
└── services/api.js            # API integration
```

### Features

- **Grid View**: All articles with badges
- **Detail View**: Full article with metadata
- **Comparison View**: Original vs Updated side-by-side
- **Statistics**: Article counts by type
- **Responsive**: Mobile-first design

### Running Locally

```bash
cd react-frontend
npm install
npm start                       # Opens on :3000
```

---

## API Documentation

### Base URL

```
http://localhost:8000/api
```

### Endpoints

#### Get All Articles

```http
GET /articles
```

**Response:**

```json
{
  "success": true,
  "data": [
    {
      "id": 1,
      "title": "Article Title",
      "url": "https://...",
      "excerpt": "Short description...",
      "content": "<html>...</html>",
      "original_article_id": null,
      "references": null,
      "is_updated": 0,
      "created_at": "2025-12-25 10:00:00",
      "updated_at": "2025-12-25 10:00:00"
    }
  ],
  "count": 5
}
```

#### Get Latest Original Article

```http
GET /articles/latest
```

#### Get Single Article

```http
GET /articles/{id}
```

#### Create Article

```http
POST /articles
Content-Type: application/json

{
  "title": "New Article",
  "content": "<p>Content here</p>",
  "excerpt": "Short description",
  "url": "https://source.com",
  "is_updated": 0
}
```

#### Update Article

```http
PUT /articles/{id}
Content-Type: application/json

{
  "title": "Updated Title",
  "is_updated": 1
}
```

#### Delete Article

```http
DELETE /articles/{id}
```

---

## Design Decisions

### Why SQLite?

- **Simplicity**: No separate DB server required
- **Portability**: Single file database
- **Perfect for MVP**: Easy to demo and deploy

### Why Mock Mode?

- **Accessibility**: Demo works without API costs
- **Testing**: Validate pipeline logic independently
- **Graceful Degradation**: Shows error handling

### Why Monorepo?

- **Organization**: All phases in one place
- **Easy Review**: Single repository to evaluate
- **Realistic**: Mimics modern development practices

### Technology Choices

- **Laravel-style PHP**: Familiar MVC patterns without framework overhead
- **React without Router**: Simpler state management for this scope
- **Vanilla CSS**: No framework dependencies, faster load
- **OpenAI GPT-4**: Industry-standard LLM with great results

---

## Future Enhancements

### Technical Improvements

- [ ] Real Laravel framework migration
- [ ] PostgreSQL for production
- [ ] Redis caching layer
- [ ] Rate limiting on API
- [ ] JWT authentication
- [ ] Comprehensive test suite (PHPUnit, Jest)

### Features

- [ ] Article editing UI in React
- [ ] Scheduled automatic updates
- [ ] Multiple LLM provider support (Anthropic, Google)
- [ ] A/B testing framework
- [ ] Analytics dashboard
- [ ] Export to PDF/Markdown
- [ ] Dark mode
- [ ] Search and filter
- [ ] Tag management
- [ ] User accounts & permissions

### Infrastructure

- [ ] Docker containerization
- [ ] CI/CD pipeline (GitHub Actions)
- [ ] Monitoring (Sentry, LogRocket)
- [ ] CDN for static assets
- [ ] Automated backups

---

---
