import React from 'react';
import { content } from '@/data/content.js';
import useDocumentTitle from '@/hooks/useDocumentTitle.js';
import './TermsAndConditions.css';

export default function TermsAndConditions() {
  const policy = content.policies?.termsAndConditions || {
    title: 'Terms & Conditions',
    blocks: []
  };

  useDocumentTitle(`${policy.title} | ${content.brand.name}`);

  return (
    <main className="policy-page">
      <div className="policy-container">
        <header className="policy-header">
          <h1 className="policy-title">{policy.title}</h1>
          <div className="policy-rule" aria-hidden="true" />
        </header>

        <div className="policy-body">
          {policy.blocks.map((block, idx) => {
            if (block.type === 'heading') {
              const HeadingTag = block.level === 1 || block.level === 2 ? 'h2' : 'h3';
              return (
                <HeadingTag key={idx} className="policy-heading">
                    {block.text}
                  </HeadingTag>
              );
            }
            if (block.type === 'paragraph') {
              return (
                <p key={idx} className="policy-paragraph">
                    {block.text}
                  </p>
              );
            }
            if (block.type === 'list') {
              return (
                <ul key={idx} className="policy-list">
                    {block.items.map((item, itemIdx) => (
                      <li key={itemIdx} className="policy-list-item">
                        {item}
                      </li>
                    ))}
                  </ul>
              );
            }
            return null;
          })}
        </div>
      </div>
    </main>
  );
}

