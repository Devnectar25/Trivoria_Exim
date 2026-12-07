import React, { useState, useRef, useEffect } from 'react';
import { content } from '@/data/content.js';
import { SCROLL_ANIMATIONS_ENABLED } from '@/config/animations.js';
import './FloatingWhatsApp.css';

export default function FloatingWhatsApp() {
  const [isOpen, setIsOpen] = useState(false);
  const [isClosing, setIsClosing] = useState(false);
  const [messages, setMessages] = useState([
    {
      id: 1,
      sender: 'bot',
      text: 'Hello! Welcome to TRIVORIA EXIM. How can we help you today?'
    }
  ]);
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef(null);
  const closeTimerRef = useRef(null);

  const openChat = () => {
    if (closeTimerRef.current) {
      clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
    setIsClosing(false);
    setIsOpen(true);
  };

  const closeChat = () => {
    if (!isOpen || isClosing) return;
    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!SCROLL_ANIMATIONS_ENABLED || prefersReducedMotion) {
      setIsOpen(false);
      return;
    }
    setIsClosing(true);
    closeTimerRef.current = setTimeout(() => {
      setIsOpen(false);
      setIsClosing(false);
      closeTimerRef.current = null;
    }, 200);
  };

  useEffect(() => {
    return () => {
      if (closeTimerRef.current) clearTimeout(closeTimerRef.current);
    };
  }, []);

  const scrollToBottom = () => {
    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    messagesEndRef.current?.scrollIntoView({
      behavior: SCROLL_ANIMATIONS_ENABLED && !prefersReducedMotion ? 'smooth' : 'auto',
    });
  };

  useEffect(() => {
    if (isOpen) {
      scrollToBottom();
    }
  }, [messages, isOpen, isTyping]);

  const handleSendMessage = (textToSend) => {
    const query = (textToSend || inputValue).trim();
    if (!query) return;

    const userMsg = {
      id: Date.now(),
      sender: 'user',
      text: query
    };

    setMessages((prev) => [...prev, userMsg]);
    setInputValue('');
    setIsTyping(true);

    setTimeout(() => {
      let reply = "Thank you for reaching out! Our export team will be delighted to assist you. For immediate inquiries or bulk quotation requests, you can also connect directly via WhatsApp or call us at +91 98201 76125.";
      
      const lower = query.toLowerCase();
      if (lower.includes('catalog') || lower.includes('product') || lower.includes('tableware') || lower.includes('acacia')) {
        reply = "We export handcrafted acacia wooden tableware including salad bowls, charcuterie boards, serving platters, and kitchenware. You can explore our catalog under 'Our Products' or request our digital export PDF catalog via WhatsApp.";
      } else if (lower.includes('quote') || lower.includes('price') || lower.includes('cost') || lower.includes('moq')) {
        reply = "We offer competitive FOB pricing with flexible MOQs tailored for global wholesale buyers. Please provide your destination port, product requirements, and quantity, or click Contact to submit our quotation form.";
      } else if (lower.includes('shipping') || lower.includes('destination') || lower.includes('export') || lower.includes('port')) {
        reply = "TRIVORIA EXIM exports to over 15+ countries worldwide with secure maritime packaging and international compliance certification. Let us know your preferred discharge port!";
      } else if (lower.includes('sample') || lower.includes('custom') || lower.includes('brand')) {
        reply = "Yes, we support custom laser engraving, custom shapes, private labeling, and export-grade custom packaging for commercial orders. Samples can be dispatched upon request.";
      }

      setMessages((prev) => [
        ...prev,
        {
          id: Date.now() + 1,
          sender: 'bot',
          text: reply
        }
      ]);
      setIsTyping(false);
    }, 550);
  };

  const quickQuestions = [
    'Acacia Tableware Catalog',
    'Request Quotation',
    'Shipping & Export Info'
  ];

  return (
    <aside className="floating-widgets-aside" aria-label="Customer Support and Instant Contact">
      {/* Floating Chatbot Window */}
      {isOpen && (
        <div
          className={`chatbot-window ${isClosing ? 'is-closing' : ''}`}
          role="dialog"
          aria-modal="true"
          aria-label="TRIVORIA Assistant"
        >
          {/* Header */}
          <div className="chatbot-header">
            <div className="chatbot-header-info">
              <div className="chatbot-avatar" aria-hidden="true">
                <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z" />
                  <circle cx="8" cy="12" r="1.2" fill="currentColor" stroke="none" />
                  <circle cx="12" cy="12" r="1.2" fill="currentColor" stroke="none" />
                  <circle cx="16" cy="12" r="1.2" fill="currentColor" stroke="none" />
                </svg>
              </div>
              <div className="chatbot-header-text">
                <h3 className="chatbot-title">TRIVORIA Assistant</h3>
                <div className="chatbot-status">
                  <span className="status-indicator"></span>
                  <span>Online • Instant Export Support</span>
                </div>
              </div>
            </div>
            <button
              type="button"
              className="chatbot-close-btn"
              onClick={closeChat}
              aria-label="Close Assistant"
            >
              ✕
            </button>
          </div>

          {/* Messages Body */}
          <div className="chatbot-body">
            {messages.map((msg) => (
              <div key={msg.id} className={`chat-message-row ${msg.sender === 'user' ? 'user-row' : 'bot-row'}`}>
                {msg.sender === 'bot' && (
                  <div className="bot-msg-avatar" aria-hidden="true">
                    T
                  </div>
                )}
                <div className={`chat-bubble ${msg.sender === 'user' ? 'user-bubble' : 'bot-bubble'}`}>
                  {msg.text}
                </div>
              </div>
            ))}

            {isTyping && (
              <div className="chat-message-row bot-row">
                <div className="bot-msg-avatar" aria-hidden="true">
                  T
                </div>
                <div className="chat-bubble bot-bubble typing-bubble">
                  <span className="typing-dot"></span>
                  <span className="typing-dot"></span>
                  <span className="typing-dot"></span>
                </div>
              </div>
            )}

            {/* Quick Suggestion Chips */}
            {messages.length <= 2 && (
              <div className="chatbot-quick-chips">
                {quickQuestions.map((chip) => (
                  <button
                    key={chip}
                    type="button"
                    className="chip-btn"
                    onClick={() => handleSendMessage(chip)}
                  >
                    {chip}
                  </button>
                ))}
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          {/* Input Form */}
          <form
            className="chatbot-input-form"
            onSubmit={(e) => {
              e.preventDefault();
              handleSendMessage();
            }}
          >
            <input
              type="text"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              placeholder="Type your message..."
              className="chatbot-input"
              aria-label="Message to assistant"
            />
            <button
              type="submit"
              className="chatbot-send-btn"
              disabled={!inputValue.trim()}
              aria-label="Send message"
            >
              <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <line x1="22" y1="2" x2="11" y2="13" />
                <polygon points="22 2 15 22 11 13 2 9 22 2" />
              </svg>
            </button>
          </form>
        </div>
      )}

      {/* Floating Buttons Group */}
      <div className="floating-buttons-group">
        {/* Chatbot Button */}
        <div className="floating-btn-wrapper">
          <button
            type="button"
            className={`floating-btn chatbot-btn ${isOpen && !isClosing ? 'active' : ''}`}
            onClick={() => (isOpen ? closeChat() : openChat())}
            aria-label={isOpen && !isClosing ? 'Close chat' : 'Chat'}
            aria-expanded={isOpen && !isClosing}
          >
            <svg
              className="btn-icon chat-icon"
              viewBox="0 0 24 24"
              width="28"
              height="28"
              fill="none"
              stroke="#FFFFFF"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z" />
              <circle cx="8" cy="12" r="1.2" fill="#FFFFFF" stroke="none" />
              <circle cx="12" cy="12" r="1.2" fill="#FFFFFF" stroke="none" />
              <circle cx="16" cy="12" r="1.2" fill="#FFFFFF" stroke="none" />
            </svg>
            <svg
              className="btn-icon chat-close-icon"
              viewBox="0 0 24 24"
              width="24"
              height="24"
              fill="none"
              stroke="#FFFFFF"
              strokeWidth="2.4"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
            <span className="floating-tooltip">{isOpen && !isClosing ? 'Close' : 'Chat'}</span>
          </button>
        </div>

        {/* Official WhatsApp Button */}
        <div className="floating-btn-wrapper">
          <a
            href={content.contact.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="floating-btn whatsapp-btn"
            aria-label="Chat on WhatsApp"
          >
            <svg className="btn-icon whatsapp-icon" viewBox="0 0 24 24" width="28" height="28" fill="currentColor" aria-hidden="true">
              <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91C2.13 13.66 2.59 15.36 3.45 16.86L2.05 22L7.3 20.62C8.75 21.41 10.38 21.83 12.04 21.83C17.5 21.83 21.95 17.38 21.95 11.92C21.95 9.27 20.92 6.78 19.05 4.91C17.18 3.03 14.69 2 12.04 2ZM12.04 20.16C10.55 20.16 9.09 19.76 7.82 19.01L7.52 18.83L4.41 19.65L5.24 16.61L5.05 16.3C4.22 14.98 3.79 13.47 3.79 11.91C3.79 7.37 7.49 3.66 12.04 3.66C14.25 3.66 16.32 4.52 17.88 6.08C19.44 7.64 20.3 9.71 20.3 11.92C20.3 16.46 16.59 20.16 12.04 20.16ZM16.56 14.37C16.31 14.25 15.09 13.65 14.86 13.57C14.64 13.48 14.47 13.44 14.31 13.69C14.14 13.94 13.66 14.51 13.51 14.68C13.37 14.84 13.22 14.86 12.97 14.74C12.72 14.61 11.92 14.35 10.97 13.51C10.23 12.85 9.73 12.03 9.58 11.78C9.44 11.53 9.56 11.4 9.69 11.27C9.8 11.16 9.94 10.99 10.06 10.84C10.19 10.7 10.23 10.59 10.31 10.43C10.39 10.26 10.35 10.12 10.29 10C10.23 9.87 9.73 8.65 9.53 8.14C9.32 7.64 9.12 7.71 8.96 7.7C8.81 7.69 8.64 7.69 8.48 7.69C8.31 7.69 8.04 7.75 7.81 8C7.58 8.25 6.94 8.85 6.94 10.07C6.94 11.29 7.83 12.47 7.95 12.63C8.08 12.8 9.7 15.3 12.18 16.37C12.77 16.62 13.23 16.78 13.59 16.89C14.19 17.08 14.73 17.05 15.16 16.99C15.65 16.91 16.66 16.38 16.87 15.79C17.08 15.19 17.08 14.69 17.01 14.57C16.95 14.45 16.81 14.41 16.56 14.37Z" />
            </svg>
            <span className="floating-tooltip">Chat on WhatsApp</span>
          </a>
        </div>
      </div>
    </aside>
  );
}
