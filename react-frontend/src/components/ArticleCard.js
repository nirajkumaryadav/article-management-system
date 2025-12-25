import React from 'react';

function ArticleCard({ article, onClick }) {
  const isUpdated = article.is_updated === 1;
  const formattedDate = new Date(article.created_at).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });

  const getExcerpt = () => {
    if (article.excerpt) {
      return article.excerpt;
    }
    // Extract text from HTML content
    const div = document.createElement('div');
    div.innerHTML = article.content || '';
    const text = div.textContent || div.innerText || '';
    return text.substring(0, 150) + (text.length > 150 ? '...' : '');
  };

  return (
    <div className="article-card" onClick={() => onClick(article)}>
      <span className={`article-badge ${isUpdated ? 'updated' : ''}`}>
        {isUpdated ? 'Updated' : 'Original'}
      </span>
      <div className="article-card-body">
        <h3>{article.title}</h3>
        <p className="article-excerpt">{getExcerpt()}</p>
        <div className="article-meta">
          <span className="article-date">
            📅 {formattedDate}
          </span>
          <span>
            {isUpdated ? '✨ Enhanced' : '📄 Source'}
          </span>
        </div>
      </div>
    </div>
  );
}

export default ArticleCard;
