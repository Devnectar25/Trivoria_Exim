import React from 'react';
import { Link } from 'react-router-dom';
import { content } from '@/data/content.js';
import useDocumentTitle from '@/hooks/useDocumentTitle.js';
import './NotFound.css';

export default function NotFound() {
  useDocumentTitle(`404 Page Not Found | ${content.brand.name}`);

  return (
    <main className="not-found-page">
      <div className="container not-found-container">
        <div className="not-found-badge">404 ERROR</div>
        <h1 className="not-found-title">Page Not Found</h1>
        <div className="not-found-rule" aria-hidden="true" />
        <p className="not-found-desc">
          The page you are looking for might have been moved, renamed, or is temporarily unavailable.
        </p>
        <div className="not-found-actions">
          <Link to="/" className="btn btn-primary">
            Return to Home
          </Link>
          <Link to="/contact" className="btn btn-white">
            Contact Support
          </Link>
        </div>
      </div>
    </main>
  );
}

