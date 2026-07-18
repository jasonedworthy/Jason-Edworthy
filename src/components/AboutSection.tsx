import { motion } from 'motion/react';
import { ArrowUpRight, Scale, Award, Shield } from 'lucide-react';
import surveyorPlans from '../assets/images/surveyor_plans_1784365802248.jpg';

export default function AboutSection() {
  return (
    <section id="about-section" className="py-24 bg-brand-cream border-b border-brand-gold/15 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
          
          {/* Photo Column Left */}
          <div className="lg:col-span-5 relative">
            {/* Elegant multi-layered image wrapper */}
            <div className="relative z-10 border border-brand-gold/30 p-2 bg-white rounded-sm shadow-2xl">
              <img
                src={surveyorPlans}
                alt="Jason Edworthy Surveying Blueprints and Compass"
                className="w-full h-auto object-cover rounded-sm filter grayscale hover:grayscale-0 transition-all duration-700"
                referrerPolicy="no-referrer"
              />
            </div>
            
            {/* Visual Gold Border Layer Offset */}
            <div className="absolute -bottom-4 -right-4 w-full h-full border border-brand-gold rounded-sm z-0 pointer-events-none" />
            
            {/* Float Badge */}
            <div className="absolute -top-4 -left-4 bg-brand-blue border border-brand-gold/30 text-white p-4 rounded-sm shadow-xl z-20 flex items-center space-x-3 max-w-[200px]">
              <Scale className="h-5 w-5 text-brand-gold flex-shrink-0" />
              <p className="font-sans text-[10px] leading-tight font-semibold uppercase tracking-wider text-slate-200">
                Statutory Arbitrators under Section 10
              </p>
            </div>
          </div>

          {/* Text Column Right */}
          <div className="lg:col-span-7 space-y-8">
            <div className="space-y-4">
              <span className="font-mono text-xs font-bold uppercase tracking-widest text-brand-gold">
                THE PRINCIPAL SURVEYOR
              </span>
              <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-brand-blue tracking-tight">
                Jason Edworthy FPWS
              </h2>
              <p className="font-sans text-xs font-semibold text-brand-gold uppercase tracking-widest">
                Chartered Surveyor Alignment | Over 15 Years of Boundary Jurisdiction
              </p>
              <div className="h-0.5 w-16 bg-brand-gold my-4" />
            </div>

            <div className="space-y-6 font-sans text-slate-600 font-light text-sm sm:text-base leading-relaxed">
              <p>
                Jason Edworthy is a distinguished specialist in boundary resolution and statutory property disputes. As a full fellow of the <strong className="font-semibold text-brand-blue">Faculty of Party Wall Surveyors (FPWS)</strong>, his practice is governed by absolute professional integrity and a deep technical comprehension of domestic and light commercial construction architectures.
              </p>
              <p>
                Under the <strong className="font-semibold text-brand-blue">Party Wall etc. Act 1996</strong>, surveyors operate under a unique legal construct. Unlike standard consultants, a Party Wall Surveyor has no "client" in the traditional sense. Once appointed, we hold a quasi-judicial duty. This means we are statutory officers whose duty is to administer the Act neutrally and protect properties on both sides of the boundary line.
              </p>
              <p className="text-xs sm:text-sm italic text-slate-500 border-l-2 border-brand-gold pl-4 bg-brand-slate/50 py-3 rounded-r">
                "Our statutory focus is simple: protect physical structures, resolve neighbour disagreements through legal clarity, and ensure construction parameters are established safely without escalating to costly common-law courtroom disputes."
              </p>
            </div>

            {/* Quick Links Group */}
            <div className="flex flex-wrap gap-4 pt-4">
              <a
                id="about-cta-roles"
                href="https://jason-edworthy.co.uk/party-wall-roles/"
                className="inline-flex items-center space-x-2 bg-brand-blue hover:bg-brand-navy-light text-brand-gold px-6 py-3.5 rounded-sm font-sans font-semibold text-xs uppercase tracking-widest transition-all duration-300 shadow-md"
              >
                <span>Explore Surveyor Roles</span>
                <ArrowUpRight className="h-4 w-4" />
              </a>

              <a
                id="about-cta-contact"
                href="https://jason-edworthy.co.uk/contact/"
                className="inline-flex items-center space-x-2 bg-transparent hover:bg-brand-slate text-brand-blue border border-brand-blue/30 px-6 py-3.5 rounded-sm font-sans font-semibold text-xs uppercase tracking-widest transition-all duration-300"
              >
                <span>Contact Our Team</span>
              </a>
            </div>

            {/* Trust Badges bottom */}
            <div className="grid grid-cols-3 gap-4 pt-6 border-t border-slate-200">
              <div className="flex items-center space-x-2">
                <div className="bg-brand-slate p-2 rounded text-brand-blue">
                  <Award className="h-4 w-4 text-brand-gold" />
                </div>
                <span className="font-sans text-[11px] font-bold text-slate-700 uppercase tracking-wide">FPWS Fellow</span>
              </div>

              <div className="flex items-center space-x-2">
                <div className="bg-brand-slate p-2 rounded text-brand-blue">
                  <Shield className="h-4 w-4 text-brand-gold" />
                </div>
                <span className="font-sans text-[11px] font-bold text-slate-700 uppercase tracking-wide">RICS Regulated</span>
              </div>

              <div className="flex items-center space-x-2">
                <div className="bg-brand-slate p-2 rounded text-brand-blue">
                  <Scale className="h-4 w-4 text-brand-gold" />
                </div>
                <span className="font-sans text-[11px] font-bold text-slate-700 uppercase tracking-wide">1996 Specialist</span>
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
