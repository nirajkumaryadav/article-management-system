# Architecture Diagram

## High-Level System Architecture

```
┌─────────────────────────────────────────────────────────────────────────────┐
│                         BEYONDCHATS ARTICLE SYSTEM                           │
└─────────────────────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────────────────────┐
│ PHASE 1: DATA INGESTION & STORAGE                                           │
├─────────────────────────────────────────────────────────────────────────────┤
│                                                                              │
│  ┌─────────────────┐         ┌──────────────────┐      ┌─────────────────┐ │
│  │  BeyondChats    │         │   Web Scraper    │      │  Laravel API    │ │
│  │     Blog        │ ──────▶ │   (Guzzle +      │ ───▶ │   (PHP 8.1)     │ │
│  │  /blogs/ page   │  HTTP   │  DomCrawler)     │      │                 │ │
│  └─────────────────┘         └──────────────────┘      │  ┌───────────┐  │ │
│                                                         │  │  SQLite   │  │ │
│  Extract:                                               │  │ Database  │  │ │
│  • Last 5 articles                                      │  └─────┬─────┘  │ │
│  • Title, URL, Content                                  │        │        │ │
│                                                         │  ┌─────▼─────┐  │ │
│                                                         │  │ Articles  │  │ │
│                                                         │  │  Table    │  │ │
│                                                         │  └───────────┘  │ │
│                                                         └─────────────────┘ │
└─────────────────────────────────────────────────────────────────────────────┘

                                        │
                                        │ REST API
                                        │ (JSON)
                                        ▼

┌─────────────────────────────────────────────────────────────────────────────┐
│ PHASE 2: AI-POWERED ARTICLE ENHANCEMENT                                     │
├─────────────────────────────────────────────────────────────────────────────┤
│                                                                              │
│  ┌──────────────────────────────────────────────────────────────────────┐  │
│  │                      NodeJS Update Pipeline                          │  │
│  └──────────────────────────────────────────────────────────────────────┘  │
│                                                                              │
│    Step 1: FETCH                    Step 2: SEARCH                          │
│  ┌──────────────────┐              ┌──────────────────┐                     │
│  │ GET /api/        │              │  Google Search   │                     │
│  │ articles/latest  │              │  (Article Title) │                     │
│  └────────┬─────────┘              └────────┬─────────┘                     │
│           │                                 │                               │
│           │ Latest Original                 │ Top 2 Results                 │
│           │ Article                         │                               │
│           ▼                                 ▼                               │
│  ┌──────────────────┐              ┌──────────────────┐                     │
│  │  Store Article   │              │  Web Scraping    │                     │
│  │   Metadata       │              │  (Cheerio)       │                     │
│  └──────────────────┘              └────────┬─────────┘                     │
│                                              │                               │
│                                              │ Reference Content             │
│                                              ▼                               │
│    Step 3: REWRITE                 ┌──────────────────────┐                 │
│  ┌──────────────────────────────┐  │   Reference Article  │                 │
│  │      OpenAI GPT-4            │  │   1: Title, Content  │                 │
│  │                              │◀─│   2: Title, Content  │                 │
│  │  Prompt:                     │  └──────────────────────┘                 │
│  │  "Rewrite original article   │                                           │
│  │   to match style of top-     │                                           │
│  │   ranking articles..."       │                                           │
│  └──────────┬───────────────────┘                                           │
│             │                                                                │
│             │ Enhanced Content                                              │
│             ▼                                                                │
│  ┌──────────────────┐                                                       │
│  │  Add References  │                                                       │
│  │  Citations       │                                                       │
│  └────────┬─────────┘                                                       │
│           │                                                                  │
│           │ Step 4: PUBLISH                                                 │
│           ▼                                                                  │
│  ┌──────────────────┐                                                       │
│  │ POST /api/       │                                                       │
│  │ articles         │                                                       │
│  │ (Updated Ver.)   │                                                       │
│  └──────────────────┘                                                       │
│                                                                              │
└─────────────────────────────────────────────────────────────────────────────┘

                                        │
                                        │ REST API
                                        │ (JSON)
                                        ▼

┌─────────────────────────────────────────────────────────────────────────────┐
│ PHASE 3: USER INTERFACE                                                     │
├─────────────────────────────────────────────────────────────────────────────┤
│                                                                              │
│  ┌──────────────────────────────────────────────────────────────────────┐  │
│  │                      React Frontend (SPA)                            │  │
│  └──────────────────────────────────────────────────────────────────────┘  │
│                                                                              │
│  ┌──────────────────┐  ┌──────────────────┐  ┌──────────────────┐         │
│  │  Statistics      │  │  Article Grid    │  │  Detail View     │         │
│  │  Dashboard       │  │                  │  │                  │         │
│  ├──────────────────┤  ├──────────────────┤  ├──────────────────┤         │
│  │ • Total: 10      │  │ ┌──────────────┐ │  │  Full Content    │         │
│  │ • Original: 5    │  │ │ Article Card │ │  │  + Metadata      │         │
│  │ • Updated: 5     │  │ │ ✓ Original   │ │  │  + References    │         │
│  └──────────────────┘  │ └──────────────┘ │  └──────────────────┘         │
│                        │ ┌──────────────┐ │                                │
│  ┌──────────────────┐  │ │ Article Card │ │  ┌──────────────────┐         │
│  │  Comparison      │  │ │ ★ Updated    │ │  │   Navigation     │         │
│  │  View            │  │ └──────────────┘ │  │                  │         │
│  ├──────────────────┤  └──────────────────┘  │ • Back to Grid   │         │
│  │  Original  vs.   │                        │ • View Source    │         │
│  │   Updated        │                        │ • Compare        │         │
│  │  Side-by-Side    │                        └──────────────────┘         │
│  └──────────────────┘                                                       │
│                                                                              │
└─────────────────────────────────────────────────────────────────────────────┘
```

## Data Flow Sequence

```
1. INITIAL SETUP (One-time)
   ──────────────────────────
   User runs: php artisan

   BeyondChats Blog ──[scrape]──▶ Web Scraper ──[parse]──▶ SQLite DB
                                                              │
                                                              └─▶ 5 Original Articles

2. ARTICLE ENHANCEMENT (On-demand)
   ────────────────────────────────
   User runs: npm start (in nodejs-script)

   NodeJS Script ──[GET]──▶ Laravel API ──▶ Latest Article
         │
         └──[search]──▶ Google ──▶ Top 2 URLs
                          │
                          └──[scrape]──▶ Reference Content
                                           │
                                           └──[combine]──▶ OpenAI GPT-4
                                                              │
                                                   Enhanced Article ◀──┘
                                                              │
         NodeJS Script ──[POST]──▶ Laravel API ──▶ Save Updated Article

3. USER VIEWS (Real-time)
   ───────────────────────
   User opens: http://localhost:3000

   React App ──[GET]──▶ Laravel API ──▶ All Articles (Original + Updated)
       │
       ├──▶ Display in Grid
       ├──▶ Show Details
       └──▶ Compare Versions
```

## Technology Stack

```
┌─────────────────────────────────────────────────────────────┐
│ FRONTEND                                                     │
├─────────────────────────────────────────────────────────────┤
│ • React 18           - UI framework                          │
│ • Axios              - HTTP client                           │
│ • CSS3               - Styling (no framework)                │
│ • Responsive Grid    - Layout                                │
└─────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────┐
│ BACKEND (API)                                                │
├─────────────────────────────────────────────────────────────┤
│ • PHP 8.1            - Server language                       │
│ • SQLite             - Database                              │
│ • Guzzle             - HTTP client                           │
│ • Symfony DomCrawler - HTML parsing                          │
│ • PDO                - Database abstraction                  │
└─────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────┐
│ AUTOMATION (NodeJS)                                          │
├─────────────────────────────────────────────────────────────┤
│ • Node.js 16+        - Runtime                               │
│ • Axios              - HTTP requests                         │
│ • Cheerio            - HTML parsing                          │
│ • OpenAI SDK         - GPT-4 integration                     │
│ • dotenv             - Configuration                         │
└─────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────┐
│ EXTERNAL SERVICES                                            │
├─────────────────────────────────────────────────────────────┤
│ • BeyondChats Blog   - Content source                        │
│ • Google Search      - Competitive analysis                  │
│ • OpenAI GPT-4       - Content rewriting                     │
└─────────────────────────────────────────────────────────────┘
```

## Database Schema

```
┌─────────────────────────────────────────────────────────────┐
│ TABLE: articles                                              │
├──────────────────────┬──────────────┬───────────────────────┤
│ Column               │ Type         │ Description           │
├──────────────────────┼──────────────┼───────────────────────┤
│ id                   │ INTEGER PK   │ Auto-increment        │
│ title                │ TEXT         │ Article title         │
│ url                  │ TEXT         │ Source URL            │
│ excerpt              │ TEXT         │ Short description     │
│ content              │ TEXT         │ Full HTML content     │
│ original_article_id  │ INTEGER FK   │ Links to original     │
│ references           │ TEXT (JSON)  │ Citation sources      │
│ is_updated           │ INTEGER      │ 0=original, 1=updated │
│ created_at           │ DATETIME     │ Creation timestamp    │
│ updated_at           │ DATETIME     │ Last modified         │
└──────────────────────┴──────────────┴───────────────────────┘

Relationships:
• articles.original_article_id → articles.id (self-referential)
• One original article can have multiple updated versions
```

## API Endpoints

```
┌─────────────────────────────────────────────────────────────┐
│ CRUD Operations                                              │
├────────┬────────────────────────┬──────────────────────────┤
│ Method │ Endpoint               │ Purpose                  │
├────────┼────────────────────────┼──────────────────────────┤
│ GET    │ /api/articles          │ List all articles        │
│ GET    │ /api/articles/latest   │ Get latest original      │
│ GET    │ /api/articles/{id}     │ Get single article       │
│ POST   │ /api/articles          │ Create article           │
│ PUT    │ /api/articles/{id}     │ Update article           │
│ DELETE │ /api/articles/{id}     │ Delete article           │
└────────┴────────────────────────┴──────────────────────────┘
```

## Deployment Architecture (Production)

```
┌─────────────────────────────────────────────────────────────┐
│                         USERS                                │
└────────────────────────┬────────────────────────────────────┘
                         │
                         │ HTTPS
                         ▼
┌─────────────────────────────────────────────────────────────┐
│                    CDN (Cloudflare)                          │
│                  Static Assets Caching                       │
└────────────────────────┬────────────────────────────────────┘
                         │
            ┌────────────┴────────────┐
            │                         │
            ▼                         ▼
┌───────────────────────┐  ┌─────────────────────────┐
│  Vercel/Netlify       │  │  Railway/Heroku         │
│  (React Frontend)     │  │  (Laravel Backend)      │
│                       │  │                         │
│  • Static hosting     │  │  • PHP 8.1              │
│  • CDN distribution   │  │  • SQLite/PostgreSQL    │
│  • Auto SSL           │  │  • Auto scaling         │
└───────────────────────┘  └─────────────────────────┘
                                      │
                                      │
                         ┌────────────┴────────────┐
                         │                         │
                         ▼                         ▼
              ┌──────────────────┐    ┌──────────────────┐
              │   OpenAI API     │    │  Cron Service    │
              │   (GPT-4)        │    │  (NodeJS Script) │
              └──────────────────┘    └──────────────────┘
```
