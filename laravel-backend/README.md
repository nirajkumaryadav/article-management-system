# Laravel Backend

Simple PHP-based API for managing articles with CRUD operations.

## Requirements

- PHP 8.1 or higher
- Composer
- SQLite (built into PHP)

## Installation

1. Install dependencies:

```bash
cd laravel-backend
composer install
```

2. Initialize database and seed articles:

```bash
php artisan
```

## Running the Server

Start the PHP development server:

```bash
php -S localhost:8000 -t public
```

The API will be available at `http://localhost:8000`

## API Endpoints

| Method | Endpoint               | Description                 |
| ------ | ---------------------- | --------------------------- |
| GET    | `/api/articles`        | Get all articles            |
| GET    | `/api/articles/latest` | Get latest original article |
| GET    | `/api/articles/{id}`   | Get single article          |
| POST   | `/api/articles`        | Create new article          |
| PUT    | `/api/articles/{id}`   | Update article              |
| DELETE | `/api/articles/{id}`   | Delete article              |

## Example Requests

### Get all articles

```bash
curl http://localhost:8000/api/articles
```

### Get latest article

```bash
curl http://localhost:8000/api/articles/latest
```

### Create article

```bash
curl -X POST http://localhost:8000/api/articles \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Test Article",
    "content": "Article content here",
    "excerpt": "Short description"
  }'
```

### Update article

```bash
curl -X PUT http://localhost:8000/api/articles/1 \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Updated Title",
    "is_updated": 1
  }'
```

## Database Schema

The `articles` table contains:

- `id` - Auto-incrementing primary key
- `title` - Article title (required)
- `url` - Source URL
- `excerpt` - Short description
- `content` - Full article content (HTML)
- `original_article_id` - Reference to original article (for updated versions)
- `references` - JSON string of reference URLs
- `is_updated` - Boolean flag (0 = original, 1 = updated)
- `created_at` - Timestamp
- `updated_at` - Timestamp

## Project Structure

```
laravel-backend/
├── app/
│   ├── Controllers/
│   │   └── ArticleController.php
│   └── Models/
│       └── Article.php
├── config/
│   └── database.php
├── database/
│   ├── schema.sql
│   └── database.sqlite
├── public/
│   └── index.php
├── scraper.php
├── artisan
└── composer.json
```
