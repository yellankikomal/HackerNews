import React from 'react';

const Tabs = ({ activeTab, setActiveTab }) => {
  return (
    <div className="tabs-container">
      <button 
        className={`tab-button ${activeTab === 'search' ? 'active' : ''}`}
        onClick={() => setActiveTab('search')}
      >
        Keyword Search
      </button>
      <button 
        className={`tab-button ${activeTab === 'articles' ? 'active' : ''}`}
        onClick={() => setActiveTab('articles')}
      >
        Stored Articles
      </button>
      <button 
        className={`tab-button ${activeTab === 'images' ? 'active' : ''}`}
        onClick={() => setActiveTab('images')}
      >
        Image Upload
      </button>
    </div>
  );
};

export default Tabs;
