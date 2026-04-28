const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://127.0.0.1:8002';

export const fetchArticlesByKeyword = async (keyword) => {
  const response = await fetch(`${API_BASE_URL}/search?keyword=${encodeURIComponent(keyword)}`);
  if (!response.ok) throw new Error('Failed to fetch articles');
  return response.json();
};

export const fetchAllArticles = async () => {
  const response = await fetch(`${API_BASE_URL}/articles`);
  if (!response.ok) throw new Error('Failed to fetch articles');
  return response.json();
};

export const fetchAllImages = async () => {
  const response = await fetch(`${API_BASE_URL}/images`);
  if (!response.ok) throw new Error('Failed to fetch images');
  return response.json();
};

export const uploadImage = async (formData) => {
  const response = await fetch(`${API_BASE_URL}/upload-image`, {
    method: 'POST',
    body: formData,
  });
  if (!response.ok) throw new Error('Failed to upload image');
  return response.json();
};

export const getImageUrl = (filename) => {
  return `${API_BASE_URL}/${filename}`;
};
