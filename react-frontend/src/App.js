import React, { useState, useEffect } from 'react';
import { articleService } from './services/api';
import ArticleCard from './components/ArticleCard';
import ArticleDetail from './components/ArticleDetail';
import ComparisonView from './components/ComparisonView';

function App() {
  const [articles, setArticles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selectedArticle, setSelectedArticle] = useState(null);
  const [viewMode, setViewMode] = useState('grid'); // 'grid', 'detail', 'comparison'
  const [comparisonPair, setComparisonPair] = useState({ original: null, updated: null });

  useEffect(() => {
    loadArticles();
  }, []);

  const loadArticles = async () => {
    try {
      setLoading(true);
      setError(null);
      const response = await articleService.getAllArticles();
      
      if (response.success) {
        setArticles(response.data || []);
      } else {
        setError('Failed to load articles');
      }
    } catch (err) {
      setError(`Error loading articles: ${err.message}`);
      console.error('Error:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleArticleClick = (article) => {
    setSelectedArticle(article);
    setViewMode('detail');

    // If this is an updated article, try to find its original
    if (article.is_updated && article.original_article_id) {
      const original = articles.find(a => a.id === article.original_article_id);
      if (original) {
        setComparisonPair({ original, updated: article });
      }
    }
    // If this is an original article, try to find its updated version
    else if (!article.is_updated) {
      const updated = articles.find(a => a.original_article_id === article.id);
      if (updated) {
        setComparisonPair({ original: article, updated });
      }
    }
  };

  const handleBackToGrid = () => {
    setViewMode('grid');
    setSelectedArticle(null);
    setComparisonPair({ original: null, updated: null });
  };

  const handleShowComparison = () => {
    if (comparisonPair.original && comparisonPair.updated) {
      setViewMode('comparison');
    }
  };

  const getStats = () => {
    const total = articles.length;
    const original = articles.filter(a => !a.is_updated).length;
    const updated = articles.filter(a => a.is_updated).length;
    return { total, original, updated };
  };

  const stats = getStats();

  return (
    <div className="App">
      <header className="header">
        <div className="container">
          <h1>Article Manager</h1>
          <p>View, compare, and manage your original and AI-updated articles</p>
        </div>
      </header>

      <main className="container">
        {loading && (
          <div className="loading">
            <div className="spinner"></div>
            <p>Loading articles...</p>
          </div>
        )}

        {error && (
          <div className="error">
            <strong>Error:</strong> {error}
            <button 
              className="btn btn-secondary" 
              onClick={loadArticles}
              style={{ marginLeft: '1rem' }}
            >
              Retry
            </button>
          </div>
        )}

        {!loading && !error && viewMode === 'grid' && (
          <>
            <div className="stats">
              <div className="stat-card">
                <span className="stat-number">{stats.total}</span>
                <span className="stat-label">Total Articles</span>
              </div>
              <div className="stat-card">
                <span className="stat-number">{stats.original}</span>
                <span className="stat-label">Original</span>
              </div>
              <div className="stat-card">
                <span className="stat-number">{stats.updated}</span>
                <span className="stat-label">Updated</span>
              </div>
            </div>

            {articles.length === 0 ? (
              <div style={{ textAlign: 'center', padding: '3rem' }}>
                <h2>No articles found</h2>
                <p style={{ color: 'var(--text-secondary)', marginTop: '1rem' }}>
                  Run the Laravel seeder to import articles from BeyondChats.
                </p>
                <code style={{ 
                  display: 'block', 
                  marginTop: '1rem', 
                  padding: '1rem', 
                  background: '#f1f5f9',
                  borderRadius: '8px'
                }}>
                  cd laravel-backend && php artisan
                </code>
              </div>
            ) : (
              <div className="article-grid">
                {articles.map(article => (
                  <ArticleCard
                    key={article.id}
                    article={article}
                    onClick={handleArticleClick}
                  />
                ))}
              </div>
            )}
          </>
        )}

        {!loading && !error && viewMode === 'detail' && selectedArticle && (
          <>
            {comparisonPair.original && comparisonPair.updated && (
              <div style={{ marginBottom: '1rem', textAlign: 'center' }}>
                <button className="btn btn-primary" onClick={handleShowComparison}>
                  🔄 Compare Original vs Updated
                </button>
              </div>
            )}
            <ArticleDetail
              article={selectedArticle}
              onClose={handleBackToGrid}
            />
          </>
        )}

        {!loading && !error && viewMode === 'comparison' && (
          <ComparisonView
            originalArticle={comparisonPair.original}
            updatedArticle={comparisonPair.updated}
            onClose={handleBackToGrid}
          />
        )}
      </main>

      <footer className="footer">
        <div className="container">
          <p>BeyondChats Assignment - Full Stack Article Management System</p>
          <p style={{ fontSize: '0.875rem', marginTop: '0.5rem' }}>
            Built with Laravel, NodeJS, React | Phase 1, 2 & 3 Complete
          </p>
        </div>
      </footer>
    </div>
  );
}

export default App;
