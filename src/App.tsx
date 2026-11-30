import React, { useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './sections/Hero';
import { About } from './sections/About';
import { Services } from './sections/Services';
import { Portfolio } from './sections/Portfolio';
import { VideoShowcase } from './sections/VideoShowcase';
import { WhyChooseUs } from './sections/WhyChooseUs';
import { Process } from './sections/Process';
import { Testimonials } from './sections/Testimonials';
import { InstagramGallery } from './sections/InstagramGallery';
import { CTA } from './sections/CTA';
import { ContactForm } from './sections/ContactForm';
import { Footer } from './components/Footer';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';
import { AvailabilityModal } from './components/AvailabilityModal';

export default function App() {
  const [isAvailabilityModalOpen, setIsAvailabilityModalOpen] = useState(false);
  const [preselectedService, setPreselectedService] = useState<string | undefined>(undefined);
  const [selectedFilmId, setSelectedFilmId] = useState<string | null>(null);

  const handleOpenBooking = (serviceTitle?: string) => {
    setPreselectedService(serviceTitle);
    setIsAvailabilityModalOpen(true);
  };

  const handleNavigateToFullForm = () => {
    setIsAvailabilityModalOpen(false);
    const contactElement = document.getElementById('contact');
    if (contactElement) {
      contactElement.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleOpenReelModal = (filmId?: string) => {
    if (filmId) {
      setSelectedFilmId(filmId);
    }
    const filmsElement = document.getElementById('films');
    if (filmsElement) {
      filmsElement.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-[#08080a] text-[#f4f4f5] flex flex-col font-sans selection:bg-[#dfb76c]/30 selection:text-[#fef08a]">
      {/* Fixed Sticky Header Navigation */}
      <Navbar onOpenBooking={handleOpenBooking} />

      {/* Main Sections Hierarchy */}
      <main className="flex-1">
        {/* 1. Hero Section */}
        <Hero
          onOpenBooking={handleOpenBooking}
          onOpenVideoModal={handleOpenReelModal}
        />

        {/* 2. Intro / About Section */}
        <About onOpenBooking={handleOpenBooking} />

        {/* 3. Services Section (11 Comprehensive Disciplines) */}
        <Services onOpenBooking={handleOpenBooking} />

        {/* 4. Featured Work / Portfolio Section with Lightbox */}
        <Portfolio onOpenBooking={handleOpenBooking} />

        {/* 5. Cinematic Films Section with Video Player Modal */}
        <VideoShowcase
          onOpenBooking={handleOpenBooking}
          selectedFilmId={selectedFilmId}
          onClearSelectedFilmId={() => setSelectedFilmId(null)}
        />

        {/* 6. Why Youngs Films (Stats & 8 Pillars) */}
        <WhyChooseUs />

        {/* 7. 4-Step Process Section */}
        <Process onOpenBooking={handleOpenBooking} />

        {/* 8. Client Testimonials Carousel */}
        <Testimonials />

        {/* 9. Instagram Social Feed Gallery */}
        <InstagramGallery />

        {/* 10. Cinematic Dramatic Call to Action */}
        <CTA onOpenBooking={handleOpenBooking} />

        {/* 11. Contact & Enquiry Form with Studio Directory & FAQ */}
        <ContactForm preselectedService={preselectedService} />
      </main>

      {/* 12. Footer */}
      <Footer />

      {/* 13. Floating WhatsApp Direct Action Button */}
      <FloatingWhatsApp />

      {/* 14. Fast Date Availability Modal */}
      <AvailabilityModal
        isOpen={isAvailabilityModalOpen}
        onClose={() => setIsAvailabilityModalOpen(false)}
        initialService={preselectedService}
        onNavigateToFullForm={handleNavigateToFullForm}
      />
    </div>
  );
}
