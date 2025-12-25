# 🚀 Quick Start Guide

Get up and running in 5 minutes!

## Prerequisites Checklist

Before you begin, ensure you have:

- [ ] **PHP 8.1+** installed ([Download](https://www.php.net/downloads))
- [ ] **Composer** installed ([Download](https://getcomposer.org/download/))
- [ ] **Node.js 16+** installed ([Download](https://nodejs.org/))
- [ ] **npm** (comes with Node.js)
- [ ] **Git** (optional, for cloning)

### Verify Installation

```bash
php -v        # Should show 8.1 or higher
composer -V   # Should show Composer version
node -v       # Should show v16 or higher
npm -v        # Should show npm version
```

---

## Option 1: Automated Setup (Recommended)

### Windows

```bash
# Run the setup script
setup.bat
```

### macOS/Linux

```bash
# Make the script executable
chmod +x setup.sh

# Run it
./setup.sh
```

The script will:

1. Install all dependencies
2. Set up the database
3. Seed with sample articles
4. Configure environment files

---

## Option 2: Manual Setup

### Step 1: Setup Laravel Backend (5 min)

```bash
# Navigate to backend directory
cd laravel-backend

# Install PHP dependencies
composer install

# Initialize database and seed articles
php artisan

# You should see: "Successfully imported: X / 5 articles"

# Start the API server
php -S localhost:8000 -t public
```

**Expected output:**

```
PHP 8.1.0 Development Server (http://localhost:8000) started
```

**Test it:** Open http://localhost:8000/api/articles in your browser

---

### Step 2: Setup NodeJS Script (2 min)

Open a **new terminal window**:

```bash
# Navigate to nodejs directory
cd nodejs-script

# Install Node dependencies
npm install

# (Optional) Configure OpenAI API key
cp .env.example .env
# Edit .env and add: OPENAI_API_KEY=your-key-here

# Run the update pipeline
npm start
```

**Expected output:**

```
╔════════════════════════════════════════════════════════╗
║   BeyondChats Article Update Pipeline - Phase 2       ║
╚════════════════════════════════════════════════════════╝

Fetching latest article...
  ✓ Article fetched successfully

Searching Google...
  ✓ Found: ...
```

**Note:** This works without an API key using mock mode!

---

### Step 3: Setup React Frontend (3 min)

Open **another new terminal window**:

```bash
# Navigate to frontend directory
cd react-frontend

# Install React dependencies
npm install

# Start the development server
npm start
```

**Expected output:**

```
Compiled successfully!

You can now view beyondchats-article-viewer in the browser.

  Local:            http://localhost:3000
  On Your Network:  http://192.168.x.x:3000
```

**Your browser should automatically open to http://localhost:3000**

---

## You're Done!

You should now have:

1. ✅ **Laravel API** running on http://localhost:8000
2. ✅ **React App** running on http://localhost:3000
3. ✅ **Articles** displayed in your browser

---

## Complete Workflow Demo

Let's see all three phases in action:

### 1. View Original Articles

- Open http://localhost:3000
- You should see 5 original articles from BeyondChats

### 2. Create an Updated Article

In the `nodejs-script` terminal, run:

```bash
npm start
```

This will:

1. Fetch the latest original article
2. Search Google for similar content
3. Use AI to rewrite it
4. Publish the updated version

### 3. Compare Versions

- Refresh your browser (http://localhost:3000)
- You should now see both original AND updated articles
- Click on an article to view details
- Click "Compare" to see side-by-side view

---

## Troubleshooting

### "Address already in use" (Port 8000 or 3000)

**Fix:** Use a different port

```bash
# For Laravel (choose any port like 8080)
php -S localhost:8080 -t public

# For React, edit package.json:
# Add "PORT=3001" before "react-scripts start"
```

### "composer: command not found"

**Fix:** Install Composer from https://getcomposer.org/download/

### "No articles found"

**Fix:** Run the database seeder

```bash
cd laravel-backend
php artisan
```

### CORS errors in browser console

**Fix:** Make sure Laravel API is running on port 8000 (or update React's `src/services/api.js`)

### Google blocks scraping

**Expected!** The NodeJS script uses mock mode when Google blocks requests. This is intentional for the demo.

### Database connection errors

**Fix:** Delete the database and recreate it

```bash
cd laravel-backend
rm database/database.sqlite
php artisan
```

---

## Next Steps

1. **Read the full README.md** for detailed documentation
2. **Check ARCHITECTURE.md** for system design
3. **Customize** the code for your needs

---

## Understanding the Project

### What does each part do?

| Component           | Purpose                                 | Technology       |
| ------------------- | --------------------------------------- | ---------------- |
| **Laravel Backend** | Stores articles, provides API           | PHP + SQLite     |
| **NodeJS Script**   | Fetches, rewrites, and updates articles | Node.js + OpenAI |
| **React Frontend**  | Displays articles to users              | React + CSS      |

### File Structure

```
beyondchats-assignment/
├── laravel-backend/     ← Phase 1: API & Database
├── nodejs-script/       ← Phase 2: AI Article Updater
├── react-frontend/      ← Phase 3: User Interface
├── README.md           ← Main documentation
├── ARCHITECTURE.md     ← System design
└── QUICKSTART.md       ← This file!
```

---

## Tips

1. **Keep terminals open:** You need 2-3 terminal windows running simultaneously
2. **Check the logs:** Each component outputs helpful debugging information
3. **Mock mode works:** Don't worry if you don't have an OpenAI API key
4. **React auto-refreshes:** Changes to React code automatically update in browser
5. **Database is SQLite:** Just a single file in `laravel-backend/database/`

---

## Verification Checklist

Before submitting, ensure:

- [ ] All three terminals are running without errors
- [ ] http://localhost:8000/api/articles returns JSON
- [ ] http://localhost:3000 shows the article grid
- [ ] At least 5 original articles are visible
- [ ] (Optional) Updated articles are visible after running NodeJS script
- [ ] Clicking an article shows full details
- [ ] Comparison view works for updated articles

---

## Still Stuck?

1. **Check the individual README files:**

   - `laravel-backend/README.md`
   - `nodejs-script/README.md`
   - `react-frontend/README.md`

2. **Review the error messages carefully** - they usually tell you what's wrong

3. **Try running each phase individually** to isolate issues

4. **Search for the specific error** in the project documentation

---

## Success!

If you see articles in your browser, congratulations!

You've successfully set up a complete full-stack application with:

- ✅ Web scraping
- ✅ Database storage
- ✅ RESTful API
- ✅ AI-powered content enhancement
- ✅ Modern React UI

Now explore the code, make improvements, and enjoy!
