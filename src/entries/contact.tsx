import React from 'react';
import ReactDOM from 'react-dom/client';
import '../index.css';
import { ContactPage } from '../components/ContactPage/ContactPage';

const mountPoint = document.getElementById('contact-page-mount');
if (mountPoint) {
  ReactDOM.createRoot(mountPoint).render(
    <React.StrictMode>
      <ContactPage />
    </React.StrictMode>
  );
}
