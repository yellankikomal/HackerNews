import React from 'react';
import { getImageUrl } from '../api';

const Card = ({ item, isImage }) => {
  if (isImage) {
    const tagsArray = item.tags ? item.tags.split(',').map(t => t.trim()) : [];
    const imageUrl = getImageUrl(item.file_path);
    
    return (
      <div className="card">
        <div className="card-image-container">
          <img src={imageUrl} alt={item.title} className="card-image" />
        </div>
        <div className="card-content">
          <div className="card-title">{item.title}</div>
          <div className="card-meta">
            <span>{item.source}</span>
            <span>{new Date(item.uploaded_at).toLocaleDateString()}</span>
          </div>
          <div className="card-tags">
            {tagsArray.map((tag, index) => (
              <span key={index} className="card-tag">{tag}</span>
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="card">
      <div className="card-content">
        <div className="card-title">{item.title}</div>
        <div className="card-meta">
          <span>By: {item.author}</span>
          <span>{new Date(item.created_at).toLocaleDateString()}</span>
        </div>
        <div style={{ fontSize: '0.875rem', color: 'var(--text-secondary)', marginBottom: '0.5rem' }}>
          <span>{item.points || 0} points • {item.num_comments || 0} comments</span>
        </div>
        <p>Keyword: <strong>{item.keyword}</strong></p>
        {item.url && (
          <a href={item.url} target="_blank" rel="noopener noreferrer" className="card-link">
            Read Original Article →
          </a>
        )}
      </div>
    </div>
  );
};

export default Card;
