# NodeJS Article Updater

Automated script that searches Google for article titles, scrapes top results, and uses LLM to rewrite articles.

## Features

- ✅ Fetches latest article from Laravel API
- ✅ Searches Google for article title
- ✅ Scrapes top 2 blog/article results
- ✅ Uses LLM (OpenAI GPT-4) to rewrite content
- ✅ Publishes updated article via API
- ✅ Adds reference citations
- ✅ Works in mock mode without API keys (for demo)

## Requirements

- Node.js 16+
- npm or yarn
- Running Laravel API (from Phase 1)

## Installation

1. Navigate to the nodejs-script directory:

```bash
cd nodejs-script
```

2. Install dependencies:

```bash
npm install
```

3. Configure environment (optional):

```bash
cp .env.example .env
# Edit .env and add your OPENAI_API_KEY if you have one
```

## Usage

Make sure the Laravel API is running on `http://localhost:8000`, then:

```bash
npm start
```

Or with custom configuration:

```bash
LARAVEL_API_URL=http://localhost:8000/api OPENAI_API_KEY=sk-xxx npm start
```

## How It Works

1. **Fetch Article**: Retrieves the latest original article from Laravel API
2. **Google Search**: Searches for the article title on Google
3. **Scrape Results**: Extracts content from top 2 search results
4. **LLM Rewrite**: Uses GPT-4 to rewrite the article based on reference content
5. **Add References**: Appends citation links to the bottom
6. **Publish**: Posts the updated article back to Laravel API

## Mock Mode

If no OpenAI API key is provided, the script runs in mock mode:

- Uses simulated Google search results
- Generates demo rewritten content
- Still publishes to the API for testing

This allows you to test the entire pipeline without API costs.

## Project Structure

```
nodejs-script/
├── index.js              # Main pipeline orchestrator
├── googleScraper.js      # Google search & web scraping
├── articleRewriter.js    # LLM integration
├── package.json
├── .env.example
└── README.md
```

## Configuration

### Environment Variables

| Variable          | Description              | Required                        |
| ----------------- | ------------------------ | ------------------------------- |
| `LARAVEL_API_URL` | Laravel API endpoint     | No (defaults to localhost:8000) |
| `OPENAI_API_KEY`  | OpenAI API key for GPT-4 | No (uses mock mode if missing)  |

## Output Example

```
╔════════════════════════════════════════════════════════╗
║   BeyondChats Article Update Pipeline - Phase 2       ║
╚════════════════════════════════════════════════════════╝

📡 Fetching latest article from: http://localhost:8000/api/articles/latest
  ✓ Article fetched successfully

Original Article: "The Future of AI-Powered Customer Support"

Searching Google for: "The Future of AI-Powered Customer Support"
  ✓ Found: AI in Customer Service: 2024 Guide
    URL: https://example.com/ai-customer-service

Scraping reference articles...
  ✓ Scraped 8543 characters

Rewriting article using LLM...
  ✓ Article rewritten successfully

Publishing updated article...
  ✓ Article published successfully

Article update pipeline completed successfully!

Results:
   Original Article ID: 1
   Updated Article ID: 6
   References: 2 sources
```

## API Integration

### Fetching Latest Article

```javascript
GET / api / articles / latest;
```

### Publishing Updated Article

```javascript
POST /api/articles
{
  "title": "Article Title (Updated)",
  "content": "<html>...</html>",
  "original_article_id": 1,
  "references": "[{\"url\": \"...\", \"title\": \"...\"}]",
  "is_updated": 1
}
```

## Troubleshooting

### Google Blocks Requests

Google may block automated requests. The script automatically falls back to mock data.

### No Articles Found

Make sure you've run the Laravel seeder: `php artisan` in the laravel-backend directory.

### API Connection Failed

Verify the Laravel server is running: `php -S localhost:8000 -t public`

## Future Enhancements

- Support for multiple LLM providers (Anthropic, Google AI)
- More sophisticated Google scraping (using official API)
- Content quality scoring
- A/B testing framework
- Scheduled automatic updates
