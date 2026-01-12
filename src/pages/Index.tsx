import { useState, useEffect } from 'react';
import MatrixRain from '@/components/MatrixRain';
import CustomCursor from '@/components/CustomCursor';
import PageLoader from '@/components/PageLoader';
import ProfileCard from '@/components/ProfileCard';
import BioSection from '@/components/BioSection';
import SocialLinks from '@/components/SocialLinks';
import ProjectsSection from '@/components/ProjectsSection';
import FloatingNav from '@/components/FloatingNav';
import MessageModal from '@/components/MessageModal';
import useScrollReveal from '@/hooks/useScrollReveal';

const Index = () => {
  const [isMessageModalOpen, setIsMessageModalOpen] = useState(false);
  
  // Initialize scroll reveal animations
  useScrollReveal();

  // Add visible class to first section after load
  useEffect(() => {
    const timer = setTimeout(() => {
      const firstSection = document.querySelector('.section-reveal');
      if (firstSection) {
        firstSection.classList.add('visible');
      }
    }, 900);

    return () => clearTimeout(timer);
  }, []);

  // Listen for message button clicks
  useEffect(() => {
    const handleMessageClick = (e: Event) => {
      const target = e.target as HTMLElement;
      const link = target.closest('a[href="#message"]');
      if (link) {
        e.preventDefault();
        setIsMessageModalOpen(true);
      }
    };

    document.addEventListener('click', handleMessageClick);
    return () => document.removeEventListener('click', handleMessageClick);
  }, []);

  return (
    <>
      {/* Page loader */}
      <PageLoader />
      
      {/* Custom cursor */}
      <CustomCursor />
      
      {/* Matrix rain background */}
      <MatrixRain />

      {/* Main content */}
      <main className="relative z-10 min-h-screen pb-32">
        {/* Hero section with profile */}
        <section className="min-h-screen flex items-center justify-center px-4 py-20">
          <ProfileCard />
        </section>

        {/* Bio section */}
        <BioSection />

        {/* Social links */}
        <SocialLinks />

        {/* Projects */}
        <ProjectsSection />

        {/* Spacer for floating nav */}
        <div className="h-24" />
      </main>

      {/* Floating navigation bar */}
      <FloatingNav />

      {/* Message Modal */}
      <MessageModal 
        isOpen={isMessageModalOpen} 
        onClose={() => setIsMessageModalOpen(false)} 
      />
    </>
  );
};

export default Index;
