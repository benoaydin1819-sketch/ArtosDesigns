import React, { useCallback, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { IntroLoader } from './components/IntroLoader';
import { CustomCursor } from './components/CustomCursor';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { AboutSection } from './components/AboutSection';
import { StorytellingStrip } from './components/StorytellingStrip';
import { ServicesSection } from './components/ServicesSection';
import { ProjectsSection } from './components/ProjectsSection';
import { ThreeVillaExperience } from './components/ThreeVillaExperience';
import { ProcessSection } from './components/ProcessSection';
import { ProjectEstimator } from './components/ProjectEstimator';
import { VisionBuilder } from './components/VisionBuilder';
import { TestimonialsSection } from './components/TestimonialsSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';

export function App() {
  const [introDone, setIntroDone] = useState(false);
  const [prefilledMessage, setPrefilledMessage] = useState('');

  const handleIntroComplete = useCallback(() => {
    setIntroDone(true);
  }, []);

  const forwardToContact = useCallback((summary: string) => {
    setPrefilledMessage(summary);
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen bg-[#080A09] text-[#F5F3EE] noise-overlay overflow-x-clip">
        {!introDone && <IntroLoader onComplete={handleIntroComplete} />}
        <CustomCursor />
        <Navbar />
        <main>
          <HeroSection ready={introDone} />
          <AboutSection />
          <StorytellingStrip />
          <ServicesSection />
          <ProjectsSection />
          <ThreeVillaExperience />
          <ProcessSection />
          <ProjectEstimator onRequestQuote={forwardToContact} />
          <VisionBuilder onDiscussVision={forwardToContact} />
          <TestimonialsSection />
          <ContactSection prefilledMessage={prefilledMessage} />
        </main>
        <Footer />
      </div>
    </MotionConfig>
  );
}

export default App;
