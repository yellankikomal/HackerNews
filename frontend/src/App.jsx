import { useState } from 'react';
import Tabs from './components/Tabs';
import KeywordSearch from './components/KeywordSearch';
import StoredArticles from './components/StoredArticles';
import ImageUpload from './components/ImageUpload';

function App() {
  const [activeTab, setActiveTab] = useState('search');

  const renderContent = () => {
    switch (activeTab) {
      case 'search':
        return <KeywordSearch />;
      case 'articles':
        return <StoredArticles />;
      case 'images':
        return <ImageUpload />;
      default:
        return <KeywordSearch />;
    }
  };

  return (
    <div className="app-container">
      <h1>Content Tracker</h1>
      <Tabs activeTab={activeTab} setActiveTab={setActiveTab} />
      
      <div className="glass-panel">
        {renderContent()}
      </div>
    </div>
  );
}

export default App;
