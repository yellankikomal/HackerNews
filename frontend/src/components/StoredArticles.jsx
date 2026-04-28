import React, { useState, useEffect } from 'react';
import { fetchAllArticles } from '../api';
import Card from './Card';

const StoredArticles = () => {
  const [articles, setArticles] = useState([]);
  const [filterText, setFilterText] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const loadArticles = async () => {
      try {
        const data = await fetchAllArticles();
        setArticles(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };
    loadArticles();
  }, []);

  const filteredArticles = articles.filter((article) => {
    const text = filterText.toLowerCase();
    return (
      (article.title && article.title.toLowerCase().includes(text)) ||
      (article.author && article.author.toLowerCase().includes(text)) ||
      (article.keyword && article.keyword.toLowerCase().includes(text))
    );
  });

  return (
    <div>
      <h2>Stored Articles</h2>
      <p>View all articles saved in your local database. Filter by title, author, or keyword.</p>
      
      <div style={{ marginTop: '1.5rem', marginBottom: '2rem' }}>
        <input 
          type="text" 
          className="form-input" 
          placeholder="Filter articles..." 
          value={filterText}
          onChange={(e) => setFilterText(e.target.value)}
        />
      </div>

      {loading && <div className="loading">Loading stored articles...</div>}
      {error && <div className="error-msg">{error}</div>}

      {!loading && !error && (
        <>
          {filteredArticles.length > 0 ? (
            <div className="grid-container" style={{ marginTop: 0 }}>
              {filteredArticles.map((article) => (
                <Card key={article.id} item={article} isImage={false} />
              ))}
            </div>
          ) : (
            <div className="empty-state">No articles found. Try searching for something new!</div>
          )}
        </>
      )}
    </div>
  );
};

export default StoredArticles;
