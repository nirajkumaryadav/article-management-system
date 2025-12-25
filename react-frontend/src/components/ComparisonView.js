import React from 'react';

function ComparisonView({ originalArticle, updatedArticle, onClose }) {
  if (!originalArticle || !updatedArticle) return null;

  return (
    <div>
      <div style={{ marginBottom: '1rem' }}>
        <button className="btn btn-secondary" onClick={onClose}>
          ← Back to Articles
        </button>
      </div>

      <div className="comparison-view">
        <div className="comparison-panel">
          <h3>📄 Original Article</h3>
          <h4 style={{ marginBottom: '1rem', color: '#64748b' }}>
            {originalArticle.title}
          </h4>
          <div 
            className="article-content"
            dangerouslySetInnerHTML={{ __html: originalArticle.content || '<p>No content available.</p>' }}
          />
        </div>

        <div className="comparison-panel">
          <h3>✨ Updated Article</h3>
          <h4 style={{ marginBottom: '1rem', color: '#10b981' }}>
            {updatedArticle.title}
          </h4>
          <div 
            className="article-content"
            dangerouslySetInnerHTML={{ __html: updatedArticle.content || '<p>No content available.</p>' }}
          />
        </div>
      </div>
    </div>
  );
}

export default ComparisonView;
