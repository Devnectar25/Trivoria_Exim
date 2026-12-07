import React from 'react';
import { useNavigate, Link } from 'react-router-dom';
import SmoothImage from '@/components/common/SmoothImage.jsx';
import './BlogCard.css';

export default function BlogCard({ post, index }) {
  const navigate = useNavigate();
  const postUrl = `/blog/${post.slug}`;

  const handleCardClick = (e) => {
    if (e.target.closest('a')) return;
    navigate(postUrl);
  };

  const handleCardKeyDown = (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      if (!e.target.closest('a')) {
        e.preventDefault();
        navigate(postUrl);
      }
    }
  };

  return (
    <article
      className="blog-card"
      onClick={handleCardClick}
      onKeyDown={handleCardKeyDown}
    >
      {/* Fixed 16:9 image frame with subtle hover zoom */}
      <div className="blog-card-media media-skeleton-surface">
        <SmoothImage
          src={post.featuredImage}
          alt={post.featuredImageAlt || post.title}
          className="blog-card-img"
          loading={index === 0 ? 'eager' : 'lazy'}
          width="600"
          height="338"
        />
      </div>

      {/* Card Content */}
      <div className="blog-card-body">
        {/* Clamped 2-line title in Playfair Display - the single focusable anchor */}
        <h2 className="blog-card-title">
          <Link
            to={postUrl}
            className="blog-card-title-link"
          >
            {post.title}
          </Link>
        </h2>

        {/* Thin leaf green decorative rule */}
        <div className="blog-card-rule" aria-hidden="true" />

        {/* Meta line in body gray #3C3C3C */}
        <p className="blog-card-meta">
          <Link
            to={postUrl}
            className="blog-meta-comment-link"
            tabIndex={-1}
            aria-label={`Leave a comment on ${post.title}`}
          >
            {post.commentText || 'Leave a Comment'}
          </Link>
          <span className="blog-meta-separator" aria-hidden="true"> / </span>
          <span className="blog-meta-text">{post.category || 'Uncategorized'}</span>
          <span className="blog-meta-separator" aria-hidden="true"> / </span>
          <span className="blog-meta-text">{post.author || 'Trivoria Exim'}</span>
        </p>

        {/* Excerpt clamped to 4 lines */}
        <p className="blog-card-excerpt">
          {post.excerpt}
        </p>

        {/* Read More button in deeper orange #B8500F */}
        <div className="blog-card-footer">
          <span className="blog-card-read-more" aria-hidden="true">
            {post.readMoreText || 'Read More »'}
          </span>
        </div>
      </div>
    </article>
  );
}

