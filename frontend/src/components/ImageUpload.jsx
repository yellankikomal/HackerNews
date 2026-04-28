import React, { useState, useEffect } from 'react';
import { fetchAllImages, uploadImage } from '../api';
import Card from './Card';

const ImageUpload = () => {
  const [images, setImages] = useState([]);
  const [loading, setLoading] = useState(true);
  
  const [file, setFile] = useState(null);
  const [title, setTitle] = useState('');
  const [source, setSource] = useState('');
  const [tags, setTags] = useState('');
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState(null);

  const loadImages = async () => {
    try {
      const data = await fetchAllImages();
      setImages(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadImages();
  }, []);

  const handleUpload = async (e) => {
    e.preventDefault();
    if (!file) {
      setError("Please select a file.");
      return;
    }
    
    setUploading(true);
    setError(null);
    
    const formData = new FormData();
    formData.append('file', file);
    formData.append('title', title);
    formData.append('source', source);
    formData.append('tags', tags);

    try {
      await uploadImage(formData);
      setFile(null);
      setTitle('');
      setSource('');
      setTags('');
      loadImages();
    } catch (err) {
      setError(err.message);
    } finally {
      setUploading(false);
    }
  };

  return (
    <div>
      <h2>Image Upload & Gallery</h2>
      
      <div style={{ display: 'grid', gridTemplateColumns: 'minmax(300px, 1fr) 2fr', gap: '2rem', marginTop: '1.5rem' }}>
        
        {/* Upload Form */}
        <div style={{ background: 'rgba(15, 23, 42, 0.4)', padding: '1.5rem', borderRadius: '1rem', border: '1px solid rgba(255,255,255,0.05)', height: 'fit-content' }}>
          <h3 style={{ marginBottom: '1rem' }}>Upload New Image</h3>
          {error && <div className="error-msg">{error}</div>}
          <form onSubmit={handleUpload}>
            <div className="form-group">
              <label className="form-label">Image File</label>
              <input 
                type="file" 
                accept="image/*"
                className="form-input" 
                onChange={(e) => setFile(e.target.files[0])}
                required
                style={{ padding: '0.5rem' }}
              />
            </div>
            <div className="form-group">
              <label className="form-label">Title</label>
              <input type="text" className="form-input" value={title} onChange={(e) => setTitle(e.target.value)} required />
            </div>
            <div className="form-group">
              <label className="form-label">Source / Photographer</label>
              <input type="text" className="form-input" value={source} onChange={(e) => setSource(e.target.value)} required />
            </div>
            <div className="form-group">
              <label className="form-label">Tags (comma separated)</label>
              <input type="text" className="form-input" placeholder="e.g. nature, inspiration" value={tags} onChange={(e) => setTags(e.target.value)} required />
            </div>
            <button type="submit" className="primary-btn" disabled={uploading}>
              {uploading ? 'Uploading...' : 'Upload to Gallery'}
            </button>
          </form>
        </div>

        {/* Gallery */}
        <div>
          <h3 style={{ marginBottom: '1rem' }}>Your Gallery</h3>
          {loading ? (
            <div className="loading">Loading gallery...</div>
          ) : images.length > 0 ? (
            <div className="grid-container" style={{ marginTop: 0 }}>
              {images.map((img) => (
                <Card key={img.id} item={img} isImage={true} />
              ))}
            </div>
          ) : (
            <div className="empty-state">Your gallery is empty. Upload some images!</div>
          )}
        </div>

      </div>
    </div>
  );
};

export default ImageUpload;
