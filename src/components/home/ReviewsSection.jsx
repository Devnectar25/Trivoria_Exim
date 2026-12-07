import React from 'react';
import { content } from '@/data/content.js';
import SmoothImage from '@/components/common/SmoothImage.jsx';
import './ReviewsSection.css';

export default function ReviewsSection() {
  const reviews = content.reviews.items;

  return (
    <section className="section section-cream" id="reviews" aria-labelledby="reviews-heading">
      <div className="container">
        <h2 id="reviews-heading">{content.reviews.heading}</h2>

        <div className="reviews-grid">
          {reviews.map((review, index) => {
            const reviewerName = (review.name || review.author || '').replace(/,\s*$/, '');
            const hasRating = typeof review.rating === 'number' && review.rating >= 1 && review.rating <= 5;

            return (
              <figure key={index} className="review-split-card">
                {/* Left Panel: Content (approx 60% on desktop) */}
                <div className="review-card-content">
                  <div className="review-card-top">
                    {/* Stars Row (shown ONLY when review has a rating from 1 to 5) */}
                    {hasRating && (
                      <div
                        className="review-card-stars"
                        role="img"
                        aria-label={`Rated ${review.rating} out of 5`}
                      >
                        {[1, 2, 3, 4, 5].map((starNum) => (
                          <svg
                            key={starNum}
                            className="review-card-star-icon"
                            width="18"
                            height="18"
                            viewBox="0 0 24 24"
                            fill={starNum <= Math.round(review.rating) ? '#E46424' : '#E7DFD0'}
                            aria-hidden="true"
                          >
                            <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" />
                          </svg>
                        ))}
                      </div>
                    )}

                    {/* Review Text */}
                    <blockquote className="review-card-quote">
                      <p className="review-card-text">{review.text}</p>
                    </blockquote>

                    {/* Attribution: Name & Company */}
                    <figcaption className="review-card-attribution">
                      <span className="review-card-name">{reviewerName}</span>
                      <cite className="review-card-company">{review.company}</cite>
                    </figcaption>
                  </div>

                  {/* Decorative Closing Quote Mark pinned at the bottom */}
                  <div className="review-card-quote-mark" aria-hidden="true">
                    ”
                  </div>
                </div>

                {/* Right Panel: Product Photo (approx 40% on desktop) */}
                <div className="review-card-media media-skeleton-surface">
                  <SmoothImage
                    src={review.photo}
                    alt={review.photoAlt || `${reviewerName} review product`}
                    className="review-card-img"
                    loading="lazy"
                    style={{ objectPosition: review.photoPosition || 'center' }}
                  />
                </div>
              </figure>
            );
          })}
        </div>
      </div>
    </section>
  );
}
