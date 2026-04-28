import React, { useState } from 'react';
import { fetchArticlesByKeyword } from '../api';
import Card from './Card';

const KeywordSearch = () => {
  const [keyword, setKeyword] = useState('');
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleSearch = async (e) => {
    e.preventDefault();
    if (!keyword.trim()) return;
    
    setLoading(true);
    setError(null);
    try {
      const data = await fetchArticlesByKeyword(keyword);
      setResults(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <h2>Search HackerNews</h2>
      <p>Enter a keyword to fetch and automatically save relevant HackerNews articles.</p>
      
      <form onSubmit={handleSearch} style={{ display: 'flex', gap: '1rem', marginTop: '1.5rem', marginBottom: '2rem' }}>
        <input 
          type="text" 
          className="form-input" 
          placeholder="e.g. machine learning, startup, react" 
          value={keyword}
          onChange={(e) => setKeyword(e.target.value)}
          required
        />
        <button type="submit" className="primary-btn" style={{ width: 'auto', whiteSpace: 'nowrap' }} disabled={loading}>
          {loading ? 'Searching...' : 'Search & Save'}
        </button>
      </form>

      {error && <div className="error-msg">{error}</div>}
      
      {results.length > 0 ? (
        <div>
          <h3 style={{ marginBottom: '1rem' }}>Results ({results.length})</h3>
          <div className="grid-container">
            {results.map((article) => (
              <Card key={article.id} item={article} isImage={false} />
            ))}
          </div>
        </div>
      ) : (
        !loading && <div className="empty-state">No results yet. Enter a keyword above to start searching!</div>
      )}
    </div>
  );
};

export default KeywordSearch;
