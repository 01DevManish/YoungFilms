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
import { SmoothScroll } from './components/motion/SmoothScroll';
import { ScrollProgress } from './components/motion/ScrollProgress';
import { CustomCursor } from './components/motion/CustomCursor';
import { Marquee } from './components/motion/Marquee';
import { ImageMarquee } from './components/motion/ImageMarquee';
import { Preloader } from './components/motion/Preloader';
import { PORTFOLIO_DATA } from './data/config';

const shouldPreload = (() => {
  try {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return false;
    return !sessionStorage.getItem('yf-preloaded');
  } catch {
    return false;
  }
})();
import { scrollToElement } from './components/motion/smoothScroll';

export default function App() {
  const [preloading, setPreloading] = useState(shouldPreload);
  const [revealed, setRevealed] = useState(!shouldPreload);
  const [isAvailabilityModalOpen, setIsAvailabilityModalOpen] = useState(false);
  const [preselectedService, setPreselectedService] = useState<string | undefined>(undefined);
  const [selectedFilmId, setSelectedFilmId] = useState<string | null>(null);

  const handleOpenBooking = (serviceTitle?: string) => {
    setPreselectedService(serviceTitle);
    setIsAvailabilityModalOpen(true);
  };

  const handleNavigateToFullForm = () => {
    setIsAvailabilityModalOpen(false);
    scrollToElement(document.getElementById('contact'));
  };

  const handleOpenReelModal = (filmId?: string) => {
    if (filmId) {
      setSelectedFilmId(filmId);
    }
    scrollToElement(document.getElementById('films'));
  };

  return (
    <div className="min-h-screen bg-[#08080a] text-[#f4f4f5] flex flex-col font-sans selection:bg-[#dfb76c]/30 selection:text-[#fef08a]">
      {preloading && (
        <Preloader
          onReveal={() => {
            setRevealed(true);
            try { sessionStorage.setItem('yf-preloaded', '1'); } catch { /* ignore */ }
          }}
          onDone={() => setPreloading(false)}
        />
      )}

      {/* Motion layer: smooth scroll, progress bar, cursor */}
      <SmoothScroll />
      <ScrollProgress />
      <CustomCursor />

      {/* Fixed Sticky Header Navigation */}
      <Navbar onOpenBooking={handleOpenBooking} />

      {/* Main Sections Hierarchy */}
      <main className="flex-1">
        {/* 1. Hero Section */}
        <Hero
          key={revealed ? 'hero-on' : 'hero-wait'}
          onOpenBooking={handleOpenBooking}
          onOpenVideoModal={handleOpenReelModal}
        />

        {/* Marquee ticker band */}
        <div className="border-y border-zinc-900 bg-[#0a0a0e] py-6 sm:py-8">
          <Marquee
            className="font-cormorant text-4xl sm:text-6xl lg:text-7xl font-semibold uppercase text-outline"
            items={['Weddings', 'Cinematic Films', 'Pre-Wedding', 'Candid Stories', 'Drone Cinematography', 'Destination Shoots']}
            speed={45}
          />
        </div>

        {/* 2. Intro / About Section */}
        <About onOpenBooking={handleOpenBooking} />

        {/* 3. Services Section (11 Comprehensive Disciplines) */}
        <Services onOpenBooking={handleOpenBooking} />

        {/* Auto-scrolling photo reel (client work) */}
        <div className="py-12 sm:py-16 bg-[#08080a] space-y-4 sm:space-y-6 overflow-hidden">
          <ImageMarquee speed={70} images={PORTFOLIO_DATA.map((p) => ({ src: p.imageUrl, alt: p.title }))} />
          <ImageMarquee speed={80} reverse images={[...PORTFOLIO_DATA].reverse().map((p) => ({ src: p.imageUrl, alt: p.title }))} />
        </div>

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
