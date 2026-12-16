import React from 'react';
import ReactDOM from 'react-dom/client';
import '../index.css';
import { BlogPage } from '../components/BlogPage/BlogPage';

const mountPoint = document.getElementById('blog-page-mount');
if (mountPoint) {
  ReactDOM.createRoot(mountPoint).render(
    <React.StrictMode>
      <BlogPage />
    </React.StrictMode>
  );
}
