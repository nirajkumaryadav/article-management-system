# React Frontend

Professional, responsive React application for viewing and comparing articles.

## Features

- ✅ Responsive grid layout for article cards
- ✅ Detailed article view with full content
- ✅ Side-by-side comparison of original vs updated articles
- ✅ Statistics dashboard
- ✅ Modern, professional UI
- ✅ Mobile-friendly design

## Requirements

- Node.js 16+
- npm or yarn
- Running Laravel API (from Phase 1)

## Installation

1. Navigate to the react-frontend directory:

```bash
cd react-frontend
```

2. Install dependencies:

```bash
npm install
```

3. Configure API URL (optional):

```bash
# Create .env file
echo "REACT_APP_API_URL=http://localhost:8000/api" > .env
```

## Running the App

Start the development server:

```bash
npm start
```

The app will open at `http://localhost:3000`

## Building for Production

```bash
npm run build
```

This creates an optimized production build in the `build/` directory.

## Features Overview

### 1. Article Grid

- Displays all articles in a responsive grid
- Color-coded badges (Original vs Updated)
- Article excerpts and metadata
- Click to view details

### 2. Article Detail View

- Full article content with HTML rendering
- Metadata (date, status, source URL)
- Reference citations (for updated articles)
- Back navigation

### 3. Comparison View

- Side-by-side comparison of original and updated versions
- Same article, different treatments
- See the impact of LLM rewriting

### 4. Statistics Dashboard

- Total article count
- Original articles count
- Updated articles count

## Project Structure

```
react-frontend/
├── public/
│   └── index.html
├── src/
│   ├── components/
│   │   ├── ArticleCard.js      # Article preview card
│   │   ├── ArticleDetail.js    # Full article view
│   │   └── ComparisonView.js   # Side-by-side comparison
│   ├── services/
│   │   └── api.js              # API integration
│   ├── App.js                  # Main app component
│   ├── index.js                # Entry point
│   └── index.css               # Global styles
├── package.json
└── README.md
```

## API Integration

The app connects to the Laravel backend API:

- `GET /api/articles` - Fetch all articles
- `GET /api/articles/{id}` - Fetch single article
- `GET /api/articles/latest` - Fetch latest article

Configure the API URL via `REACT_APP_API_URL` environment variable.

## Styling

Custom CSS with:

- CSS Variables for theming
- Responsive grid layouts
- Mobile-first design
- Smooth transitions and animations
- Professional color scheme
