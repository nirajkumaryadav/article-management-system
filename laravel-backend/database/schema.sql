CREATE TABLE IF NOT EXISTS articles (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    title TEXT NOT NULL,
    url TEXT,
    excerpt TEXT,
    content TEXT,
    original_article_id INTEGER,
    references TEXT,
    is_updated INTEGER DEFAULT 0,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    updated_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (original_article_id) REFERENCES articles(id)
);

CREATE INDEX idx_articles_created_at ON articles(created_at);
CREATE INDEX idx_articles_is_updated ON articles(is_updated);
