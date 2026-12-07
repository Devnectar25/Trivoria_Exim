import React from 'react';
import { content } from '@/data/content.js';
import BlogCard from '@/components/blog/BlogCard.jsx';
import useDocumentTitle from '@/hooks/useDocumentTitle.js';
import './Blog.css';

export default function Blog() {
  const posts = content.posts || [];
  useDocumentTitle(`Blog | ${content.brand.name}`);

  return (
    <main className="blog-page-root">
      {/* Visually hidden H1 for accessibility per requirements */}
      <h1 className="visually-hidden">Blog</h1>

      {/* Cream background band behind the post grid */}
      <section className="blog-section" aria-label="Blog posts">
        <div className="blog-container">
          <div className="blog-grid">
            {posts.map((post, index) => (
              <BlogCard key={post.id || post.slug} post={post} index={index} />
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
