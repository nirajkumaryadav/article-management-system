import React from 'react';

function ArticleDetail({ article, onClose }) {
  if (!article) return null;

  const isUpdated = article.is_updated === 1;
  const formattedDate = new Date(article.created_at).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });

  const parseReferences = () => {
    try {
      return article.references ? JSON.parse(article.references) : [];
    } catch {
      return [];
    }
  };

  const references = parseReferences();

  return (
    <div className="article-detail">
      <div className="article-detail-header">
        <h2>{article.title}</h2>
        <div className="article-info">
          <span>
            <strong>Status:</strong> {isUpdated ? '✨ Updated Version' : '📄 Original'}
          </span>
          <span>
            <strong>Published:</strong> {formattedDate}
          </span>
          <span>
            <strong>ID:</strong> #{article.id}
          </span>
          {article.url && (
            <span>
              <strong>Source:</strong>{' '}
              <a href={article.url} target="_blank" rel="noopener noreferrer">
                View Original
              </a>
            </span>
          )}
        </div>
      </div>

      <div 
        className="article-content"
        dangerouslySetInnerHTML={{ __html: article.content || '<p>No content available.</p>' }}
      />

      {references.length > 0 && (
        <div className="references">
          <h3>References</h3>
          <p>This article was updated based on insights from the following sources:</p>
          <ol>
            {references.map((ref, index) => (
              <li key={index}>
                <a href={ref.url} target="_blank" rel="noopener noreferrer">
                  {ref.title || ref.url}
                </a>
              </li>
            ))}
          </ol>
        </div>
      )}

      <div className="btn-group">
        <button className="btn btn-secondary" onClick={onClose}>
          ← Back to Articles
        </button>
        {article.url && (
          <a 
            href={article.url} 
            target="_blank" 
            rel="noopener noreferrer"
            className="btn btn-primary"
          >
            View Original Source →
          </a>
        )}
      </div>
    </div>
  );
}

export default ArticleDetail;
