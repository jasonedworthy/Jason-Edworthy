import { motion } from 'motion/react';
import { ShieldCheck, ChevronRight, Scale, Clock } from 'lucide-react';
import heroBg from '../assets/images/london_terraced_houses_1784365786322.jpg';

export default function Hero() {
  const handleScrollToForm = () => {
    const element = document.getElementById('compliance-checker');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleScrollToServices = () => {
    const element = document.getElementById('services-section');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div id="hero-container" className="relative min-h-screen flex items-center bg-brand-blue pt-20 overflow-hidden">
      {/* Background Image with elegant overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src={heroBg}
          alt="London Victorian Terraced Streets"
          className="w-full h-full object-cover object-center opacity-40 scale-105"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-brand-blue via-brand-blue/90 to-brand-blue/40" />
        <div className="absolute inset-0 bg-gradient-to-t from-brand-cream/10 via-transparent to-brand-blue/20" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-24 lg:py-32 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Hero Content Left */}
          <div className="lg:col-span-7 space-y-8">
            
            {/* Trust Badge */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center space-x-2 bg-brand-navy-light/90 border border-brand-gold/30 px-3.5 py-1.5 rounded-sm"
            >
              <ShieldCheck className="h-4 w-4 text-brand-gold" />
              <span className="font-mono text-[11px] tracking-wider text-brand-gold-light uppercase font-semibold">
                Statutory Experts | Party Wall etc. Act 1996
              </span>
            </motion.div>

            {/* Main Header */}
            <div className="space-y-4">
              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.1 }}
                className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold text-white tracking-tight leading-[1.1]"
              >
                Bespoke <span className="text-brand-gold font-display italic font-normal">Party Wall</span> Surveyors in England, UK
              </motion.h1>
              
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.2 }}
                className="font-sans text-base sm:text-lg text-slate-200 max-w-xl leading-relaxed font-light"
              >
                Protecting your property assets and civil relationships. We administer the Party Wall etc. Act 1996 with absolute legal precision, technical mastery, and structural diligence.
              </motion.p>
            </div>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.3 }}
              className="flex flex-col sm:flex-row gap-4 pt-2"
            >
              <button
                id="hero-cta-checker"
                onClick={handleScrollToForm}
                className="flex items-center justify-center space-x-2 bg-brand-gold hover:bg-brand-gold-dark text-brand-blue font-sans font-bold text-sm uppercase tracking-wider px-8 py-4 rounded-sm transition-all duration-300 shadow-xl hover:shadow-brand-gold/20 hover:-translate-y-0.5 cursor-pointer"
              >
                <span>Free Compliance Check</span>
                <ChevronRight className="h-4 w-4" />
              </button>
              
              <button
                id="hero-cta-services"
                onClick={handleScrollToServices}
                className="flex items-center justify-center space-x-2 bg-transparent hover:bg-brand-navy-light/40 border border-slate-300 text-white font-sans font-semibold text-sm uppercase tracking-wider px-8 py-4 rounded-sm transition-all duration-300 cursor-pointer"
              >
                <span>Our Services</span>
              </button>
            </motion.div>

            {/* Credibility Anchors */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="grid grid-cols-3 gap-6 pt-8 border-t border-slate-700/50 max-w-lg"
            >
              <div className="space-y-1">
                <div className="flex items-center space-x-1.5">
                  <Scale className="h-4 w-4 text-brand-gold" />
                  <span className="font-mono text-xs text-slate-400 uppercase tracking-widest">REGULATED</span>
                </div>
                <p className="font-sans font-semibold text-white text-sm sm:text-base">Statutory Code</p>
              </div>
              
              <div className="space-y-1">
                <div className="flex items-center space-x-1.5">
                  <Clock className="h-4 w-4 text-brand-gold" />
                  <span className="font-mono text-xs text-slate-400 uppercase tracking-widest">RESPONSE</span>
                </div>
                <p className="font-sans font-semibold text-white text-sm sm:text-base">Within 2 Hours</p>
              </div>

              <div className="space-y-1 text-left">
                <span className="font-mono text-xs text-brand-gold uppercase tracking-widest block font-bold">★ ★ ★ ★ ★</span>
                <p className="font-sans font-semibold text-white text-sm sm:text-base">100% Resolved</p>
              </div>
            </motion.div>

          </div>

          {/* Hero Highlight Card Right */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="lg:col-span-5 bg-brand-navy-light/80 backdrop-blur-md p-6 sm:p-8 rounded-sm border border-brand-gold/30 shadow-2xl space-y-6"
          >
            <div className="space-y-2">
              <span className="font-mono text-[10px] tracking-widest text-brand-gold uppercase block font-bold">
                Professional Consultation
              </span>
              <h2 className="font-display text-2xl font-semibold text-white leading-tight">
                Planning structural works?
              </h2>
              <p className="font-sans text-xs sm:text-sm text-slate-300 leading-relaxed font-light">
                Under the Party Wall Act, serving notice with errors can invalid your procedure, forcing costly project delays or injunctions. Ensure absolute statutory validity from day one.
              </p>
            </div>

            <div className="space-y-4">
              <div className="flex items-start space-x-3.5 bg-brand-blue/60 p-3.5 rounded-sm border border-slate-700/50">
                <div className="bg-brand-gold/10 p-2 rounded text-brand-gold mt-0.5">
                  <span className="font-mono text-xs font-bold">01</span>
                </div>
                <div>
                  <h4 className="font-sans font-semibold text-white text-sm">Submit Project Parameters</h4>
                  <p className="font-sans text-xs text-slate-400 mt-0.5">Enter details of loft, basement, or extension works.</p>
                </div>
              </div>

              <div className="flex items-start space-x-3.5 bg-brand-blue/60 p-3.5 rounded-sm border border-slate-700/50">
                <div className="bg-brand-gold/10 p-2 rounded text-brand-gold mt-0.5">
                  <span className="font-mono text-xs font-bold">02</span>
                </div>
                <div>
                  <h4 className="font-sans font-semibold text-white text-sm">Receive Statutory Guidance</h4>
                  <p className="font-sans text-xs text-slate-400 mt-0.5">Get mapped notice requirements and procedural advice.</p>
                </div>
              </div>

              <div className="flex items-start space-x-3.5 bg-brand-blue/60 p-3.5 rounded-sm border border-slate-700/50">
                <div className="bg-brand-gold/10 p-2 rounded text-brand-gold mt-0.5">
                  <span className="font-mono text-xs font-bold">03</span>
                </div>
                <div>
                  <h4 className="font-sans font-semibold text-white text-sm">Formal Surveyor Appointment</h4>
                  <p className="font-sans text-xs text-slate-400 mt-0.5">Ensure statutory awards are co-signed without friction.</p>
                </div>
              </div>
            </div>

            <button
              onClick={() => {
                const element = document.getElementById('contact-section');
                if (element) {
                  element.scrollIntoView({ behavior: 'smooth' });
                }
              }}
              className="w-full bg-transparent hover:bg-brand-gold hover:text-brand-blue text-brand-gold border border-brand-gold font-sans font-bold text-xs uppercase tracking-wider py-3.5 rounded-sm transition-all duration-300"
            >
              Request Free Initial Assessment
            </button>
          </motion.div>

        </div>
      </div>

      {/* Elegant structural divider */}
      <div className="absolute bottom-0 left-0 w-full h-16 bg-gradient-to-t from-brand-cream to-transparent pointer-events-none" />
    </div>
  );
}
