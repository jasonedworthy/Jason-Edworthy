/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from 'react';
import { Phone, ArrowUp, Sparkles, Scale, ShieldCheck } from 'lucide-react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ServicesOverview from './components/ServicesOverview';
import WhyChoose from './components/WhyChoose';
import AboutSection from './components/AboutSection';
import InteractiveCompliance from './components/InteractiveCompliance';
import ContactForm from './components/ContactForm';
import Footer from './components/Footer';

export default function App() {
  const [showFloat, setShowFloat] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      // Show float widget after scrolling 300px
      if (window.scrollY > 300) {
        setShowFloat(true);
      } else {
        setShowFloat(false);
      }

      // Calculate scroll progress percent
      const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (totalHeight > 0) {
        setScrollProgress((window.scrollY / totalHeight) * 100);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const scrollToContact = () => {
    const element = document.getElementById('contact-section');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div id="homepage-root" className="min-h-screen bg-brand-cream text-slate-800 font-sans selection:bg-brand-gold selection:text-brand-blue antialiased relative">
      
      {/* Scroll Progress indicator */}
      <div 
        id="scroll-progress-indicator"
        className="fixed top-0 left-0 h-[3px] bg-brand-gold z-[100] transition-all duration-100 pointer-events-none"
        style={{ width: `${scrollProgress}%` }}
      />

      {/* Header Navigation */}
      <Navbar />

      {/* Hero Banner Section */}
      <main id="homepage-main-content">
        <Hero />

        {/* Services Showcase */}
        <ServicesOverview />

        {/* Core Value Proposition (Why Choose Us) */}
        <WhyChoose />

        {/* Interactive Statutory Compliance Checker */}
        <InteractiveCompliance />

        {/* About Section */}
        <AboutSection />

        {/* Conversion Contact Intake Form */}
        <ContactForm />
      </main>

      {/* Corporate Footer */}
      <Footer />

      {/* Floating Action Elements (Conversion Trigger & Back-to-Top) */}
      <div className="fixed bottom-6 right-6 z-40 flex flex-col items-end space-y-3 pointer-events-none">
        
        {/* Floating Quick Consultation Callback Badge */}
        {showFloat && (
          <div 
            id="floating-consult-badge"
            className="pointer-events-auto flex items-center space-x-2 bg-brand-blue text-white p-2.5 rounded-full border border-brand-gold/30 shadow-2xl animate-bounce hover:scale-105 transition-all duration-300 cursor-pointer"
            onClick={scrollToContact}
            title="Request callback"
          >
            <div className="bg-brand-gold p-1.5 rounded-full text-brand-blue">
              <Phone className="h-4 w-4" />
            </div>
            <span className="font-sans text-xs font-bold tracking-wider uppercase pr-2 text-brand-gold">
              Free Assessment
            </span>
          </div>
        )}

        {/* Back To Top Button with scroll circle effect */}
        {showFloat && (
          <button
            id="back-to-top-button"
            onClick={scrollToTop}
            className="pointer-events-auto p-3 rounded-full bg-white text-brand-blue hover:text-brand-gold border border-slate-200 shadow-xl hover:shadow-brand-gold/10 transition-all duration-300 cursor-pointer"
            title="Back to Top"
          >
            <ArrowUp className="h-4 w-4" />
          </button>
        )}

      </div>

    </div>
  );
}
