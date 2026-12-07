import React from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import ScrollToTop from '@/components/layout/ScrollToTop.jsx';
import Header from '@/components/layout/Header.jsx';
import Footer from '@/components/layout/Footer.jsx';
import FloatingWhatsApp from '@/components/layout/FloatingWhatsApp.jsx';
import BackToTop from '@/components/layout/BackToTop.jsx';
import { SCROLL_ANIMATIONS_ENABLED, PAGE_TRANSITIONS_ENABLED } from '@/config/animations.js';
import '@/styles/scroll-animations.css';

import Home from '@/pages/Home.jsx';
import AboutUs from '@/pages/AboutUs.jsx';
import OurProducts from '@/pages/OurProducts.jsx';
import Blog from '@/pages/Blog.jsx';
import BlogPost from '@/pages/BlogPost.jsx';
import Contact from '@/pages/Contact.jsx';
import PrivacyPolicy from '@/pages/PrivacyPolicy.jsx';
import ShippingPolicy from '@/pages/ShippingPolicy.jsx';
import TermsAndConditions from '@/pages/TermsAndConditions.jsx';
import NotFound from '@/pages/NotFound.jsx';

function AppContent() {
  const { pathname } = useLocation();
  const usePageTransition = SCROLL_ANIMATIONS_ENABLED && PAGE_TRANSITIONS_ENABLED;

  return (
    <>
      <ScrollToTop />
      <Header />
      <div
        key={usePageTransition ? pathname : 'static'}
        className={usePageTransition ? 'route-transition-shell' : undefined}
      >
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about-us" element={<AboutUs />} />
          <Route path="/our-products" element={<OurProducts />} />
          <Route path="/blog" element={<Blog />} />
          <Route path="/blog/:slug" element={<BlogPost />} />
          <Route path="/trivoriaexim-first-navratri-gifting-project" element={<BlogPost />} />
          <Route path="/wooden-products-exported-from-india" element={<BlogPost />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/privacy-policy" element={<PrivacyPolicy />} />
          <Route path="/shipping-policy" element={<ShippingPolicy />} />
          <Route path="/terms-and-conditions" element={<TermsAndConditions />} />
          <Route path="/terms-condition" element={<TermsAndConditions />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </div>
      <Footer />
      <BackToTop />
      <FloatingWhatsApp />
    </>
  );
}

export default function App() {
  return (
    <Router>
      <AppContent />
    </Router>
  );
}
