import React from 'react';
import Hero from '@/components/home/Hero.jsx';
import AboutSection from '@/components/home/AboutSection.jsx';
import CollectionsSection from '@/components/home/CollectionsSection.jsx';
import TablewareSection from '@/components/home/TablewareSection.jsx';
import ReviewsSection from '@/components/home/ReviewsSection.jsx';
import ImageStrip from '@/components/home/ImageStrip.jsx';
import KitchenwareSection from '@/components/home/KitchenwareSection.jsx';
import CountriesSection from '@/components/home/CountriesSection.jsx';
import LocationSection from '@/components/home/LocationSection.jsx';

export default function Home() {
  return (
    <main>
      <Hero />
      <AboutSection />
      <CollectionsSection />
      <TablewareSection />
      <ReviewsSection />
      <ImageStrip />
      <KitchenwareSection />
      <CountriesSection />
      <LocationSection />
    </main>
  );
}
