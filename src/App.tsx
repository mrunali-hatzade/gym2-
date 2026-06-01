/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import Navbar from './sections/Navbar';
import Hero from './sections/Hero';
import About from './sections/About';
import Programs from './sections/Programs';
import Transformation from './sections/Transformation';
import Trainers from './sections/Trainers';
import Pricing from './sections/Pricing';
import Gallery from './sections/Gallery';
import Testimonials from './sections/Testimonials';
import BookingSection from './sections/BookingSection';
import ContactSection from './sections/ContactSection';
import Footer from './sections/Footer';

export default function App() {
  const [activeSection, setActiveSection] = useState('top');
  const [selectedProgramTitle, setSelectedProgramTitle] = useState('');
  const [mousePos, setMousePos] = useState({ x: -100, y: -100 });
  const [isDesktop, setIsDesktop] = useState(false);

  // Smooth Scroll Trigger Helper
  const navigateToSection = (sectionId: string) => {
    if (sectionId === 'top') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      setActiveSection('top');
      return;
    }

    const docElement = document.getElementById(sectionId);
    if (docElement) {
      docElement.scrollIntoView({ behavior: 'smooth', block: 'start' });
      setActiveSection(sectionId);
    }
  };

  // Pre-fill bookings track and smooth scroll down
  const handleSelectProgram = (programTitle: string) => {
    setSelectedProgramTitle(programTitle);
    setTimeout(() => {
      navigateToSection('booking');
    }, 100);
  };

  // Track cursor hover light glow offsets
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePos({ x: e.clientX, y: e.clientY });
    };

    const checkDevice = () => {
      setIsDesktop(window.innerWidth > 1024);
    };

    checkDevice();
    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('resize', checkDevice);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('resize', checkDevice);
    };
  }, []);

  // Set up Section Intersection Observers to update active navbar tabs on scroll
  useEffect(() => {
    const sections = ['philosophy', 'programs', 'transformations', 'coaches', 'pricing', 'gallery', 'booking', 'contacts'];
    
    const observers = sections.map((sectionId) => {
      const el = document.getElementById(sectionId);
      if (!el) return null;

      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              setActiveSection(sectionId);
            }
          });
        },
        { rootMargin: '-30% 0px -60% 0px' } // triggers when item is centered in viewpoint
      );

      observer.observe(el);
      return { el, observer };
    });

    const handleTopScroll = () => {
      if (window.scrollY < 200) {
        setActiveSection('top');
      }
    };
    window.addEventListener('scroll', handleTopScroll);

    return () => {
      window.removeEventListener('scroll', handleTopScroll);
      observers.forEach((obs) => {
        if (obs) obs.observer.unobserve(obs.el);
      });
    };
  }, []);

  return (
    <div className="bg-zinc-950 font-sans text-white min-h-screen relative selection:bg-orange-500 selection:text-white antialiased overflow-x-hidden">
      
      {/* Premium Desktop Subtle Torch Light Cursor Glow */}
      {isDesktop && (
        <div
          className="fixed pointer-events-none z-40 w-[600px] h-[600px] rounded-full bg-orange-500/[0.015] blur-[150px] -translate-x-1/2 -translate-y-1/2 transition-all duration-300 ease-out"
          style={{
            left: `${mousePos.x}px`,
            top: `${mousePos.y}px`,
          }}
        />
      )}

      {/* Primary Sticky Header */}
      <Navbar onNavigate={navigateToSection} activeSection={activeSection} />

      {/* Main Structural Page Flow */}
      <main>
        {/* 1. Hero Block */}
        <Hero 
          onCtaclick={() => navigateToSection('booking')} 
          onExplorePrograms={() => navigateToSection('programs')} 
        />

        {/* 2. Philosophy Block */}
        <About />

        {/* 3. Performance Programs Grid */}
        <Programs onSelectProgram={handleSelectProgram} />

        {/* 4. Biological Transitions Comparison Slider */}
        <Transformation />

        {/* 5. Coach Catalysts Profiles */}
        <Trainers />

        {/* 6. Membership Investment Plans */}
        <Pricing onSelectPlan={handleSelectProgram} />

        {/* 7. Image Survey Gallery */}
        <Gallery />

        {/* 8. Verified Reviews Carousel */}
        <Testimonials />

        {/* 9. Booking induction Form Gateway */}
        <BookingSection selectedProgramTitle={selectedProgramTitle} />

        {/* 10. Club Details & Radar Maps Coordinates */}
        <ContactSection />
      </main>

      {/* 11. Multi-Column Footer & Newsletter */}
      <Footer onNavigate={navigateToSection} />
    </div>
  );
}
