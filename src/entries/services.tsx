import React from 'react';
import ReactDOM from 'react-dom/client';
import '../index.css';
import { ServicesPage } from '../components/ServicesPage/ServicesPage';

const mountPoint = document.getElementById('services-page-mount');
if (mountPoint) {
  ReactDOM.createRoot(mountPoint).render(
    <React.StrictMode>
      <ServicesPage />
    </React.StrictMode>
  );
}
