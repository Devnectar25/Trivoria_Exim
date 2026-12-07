import React, { useState, useMemo } from 'react';
import { useParams, useLocation } from 'react-router-dom';
import { content } from '@/data/content.js';
import Lightbox from '@/components/common/Lightbox.jsx';
import SmoothImage from '@/components/common/SmoothImage.jsx';
import './BlogPost.css';

export default function BlogPost() {
  const { slug } = useParams();
  const location = useLocation();

  // Find post matching slug or pathname
  const currentSlug = (slug || location.pathname.replace(/^\/(blog\/)?/, '').replace(/\/$/, '')).trim();

  const post = useMemo(() => {
    return content.posts?.find(p => {
      if (p.slug === currentSlug) return true;
      const cleanA = p.slug.replace(/[^a-z0-9]/gi, '');
      const cleanB = currentSlug.replace(/[^a-z0-9]/gi, '');
      return cleanA === cleanB;
    });
  }, [currentSlug]);

  // Collect images for Lightbox
  const lightboxImages = useMemo(() => {
    if (!post) return [];
    const list = [];
    if (post.featuredImage) {
      list.push({
        src: post.featuredImage,
        alt: post.featuredImageAlt || post.title,
        title: post.title
      });
    }
    if (Array.isArray(post.blocks)) {
      post.blocks.forEach(b => {
        if (b.type === 'image' && b.src) {
          list.push({
            src: b.src,
            alt: b.alt || post.title,
            title: b.caption || post.title
          });
        }
      });
    }
    return list;
  }, [post]);

  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [activeImageIndex, setActiveImageIndex] = useState(0);

  const openLightboxAtSrc = (src) => {
    const idx = lightboxImages.findIndex(img => img.src === src);
    if (idx !== -1) {
      setActiveImageIndex(idx);
    } else {
      setActiveImageIndex(0);
    }
    setLightboxOpen(true);
  };

  if (!post) {
    return (
      <main className="blog-post-page">
        <div className="article-container" style={{ textAlign: 'center', padding: '80px 20px' }}>
          <h1 className="article-title">Post Not Found</h1>
        </div>
      </main>
    );
  }

  return (
    <main className="blog-post-page">
      <article className="article-layout">
        <div className="article-container">
          {/* Exactly one H1 per page: The Article Title */}
          <header className="article-header">
            <h1 className="article-title">{post.title}</h1>

            {/* Meta Line in #3C3C3C: Leave a Comment / Uncategorized / Trivoria Exim */}
            <p className="article-meta">
              <span className="article-meta-comment">{post.commentText || 'Leave a Comment'}</span>
              <span className="article-meta-sep" aria-hidden="true"> / </span>
              <span className="article-meta-item">{post.category || 'Uncategorized'}</span>
              <span className="article-meta-sep" aria-hidden="true"> / </span>
              <span className="article-meta-item">{post.author || 'Trivoria Exim'}</span>
            </p>

            {/* Thin decorative leaf green rule */}
            <div className="article-header-rule" aria-hidden="true" />
          </header>

          {/* Featured Image in 16:9 Frame */}
          <div
            className="article-featured-frame media-skeleton-surface"
            onClick={() => openLightboxAtSrc(post.featuredImage)}
            title="Click to expand image"
            role="button"
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                openLightboxAtSrc(post.featuredImage);
              }
            }}
          >
            <SmoothImage
              src={post.featuredImage}
              alt={post.featuredImageAlt || post.title}
              className="article-featured-img"
              width="1024"
              height="576"
              loading="eager"
            />
          </div>

          {/* Article Body at comfortable 70-character reading width */}
          <div className="article-body">
            {Array.isArray(post.blocks) && post.blocks.map((block, idx) => {
              if (block.type === 'heading') {
                // Ensure only one H1 on the page; demote H1 in body to H2
                const HeadingTag = block.level === 1 || block.level === 2 ? 'h2' : block.level === 3 ? 'h3' : 'h4';
                return (
                  <HeadingTag key={idx} className={`article-heading article-heading-${block.level}`}>
                    {block.text}
                  </HeadingTag>
                );
              }

              if (block.type === 'paragraph') {
                return (
                  <p key={idx} className="article-paragraph">
                    {block.text}
                  </p>
                );
              }

              if (block.type === 'list' && Array.isArray(block.items)) {
                return (
                  <ul key={idx} className="article-list">
                    {block.items.map((item, itemIdx) => (
                      <li key={itemIdx} className="article-list-item">
                        {item}
                      </li>
                    ))}
                  </ul>
                );
              }

              if (block.type === 'image') {
                return (
                  <figure
                    key={idx}
                    className="article-figure media-skeleton-surface"
                    onClick={() => openLightboxAtSrc(block.src)}
                    title="Click to expand image"
                    role="button"
                    tabIndex={0}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        openLightboxAtSrc(block.src);
                      }
                    }}
                  >
                    <SmoothImage
                      src={block.src}
                      alt={block.alt || post.title}
                      className="article-img"
                      loading="lazy"
                    />
                    {block.caption && (
                      <figcaption className="article-caption">{block.caption}</figcaption>
                    )}
                  </figure>
                );
              }

              if (block.type === 'blockquote') {
                return (
                  <blockquote key={idx} className="article-blockquote">
                    {block.text}
                  </blockquote>
                );
              }

              return null;
            })}
          </div>
        </div>
      </article>

      {/* Lightbox modal for enlarged image viewing */}
      <Lightbox
        isOpen={lightboxOpen}
        images={lightboxImages}
        currentIndex={activeImageIndex}
        onClose={() => setLightboxOpen(false)}
        onPrev={() => setActiveImageIndex(prev => (prev - 1 + lightboxImages.length) % lightboxImages.length)}
        onNext={() => setActiveImageIndex(prev => (prev + 1) % lightboxImages.length)}
      />
    </main>
  );
}

