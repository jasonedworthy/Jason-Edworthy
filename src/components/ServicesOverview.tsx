import { useState, ComponentType } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { SERVICES, ServiceDetail } from '../data';
import { ShieldAlert, Layers, Users, CheckCircle, ArrowUpRight, ChevronDown, ChevronUp } from 'lucide-react';

const iconMap: Record<string, ComponentType<{ className?: string }>> = {
  ShieldAlert,
  Layers,
  Users
};

export default function ServicesOverview() {
  const [selectedService, setSelectedService] = useState<ServiceDetail | null>(null);
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  const toggleServiceExpand = (service: ServiceDetail) => {
    if (selectedService?.id === service.id) {
      setSelectedService(null);
    } else {
      setSelectedService(service);
    }
  };

  return (
    <section id="services-section" className="py-24 bg-brand-cream border-t border-brand-gold/15 relative overflow-hidden">
      {/* Absolute faint background pattern */}
      <div className="absolute inset-0 opacity-[0.02] pointer-events-none bg-[radial-gradient(#0B2240_1px,transparent_1px)] [background-size:16px_16px]" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <span className="font-mono text-xs font-bold uppercase tracking-widest text-brand-gold">
            PROFESSIONAL PRACTICE AREAS
          </span>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-brand-blue tracking-tight">
            Specialist Statutory Services & Boundary Counsel
          </h2>
          <div className="h-0.5 w-16 bg-brand-gold mx-auto my-4" />
          <p className="font-sans text-slate-600 font-light leading-relaxed text-sm sm:text-base">
            We provide impartial statutory administration under the Party Wall etc. Act 1996, boundary risk management, and expert-led dispute resolutions for developments across all regions of England.
          </p>
        </div>

        {/* 4 Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
          {SERVICES.map((service, index) => {
            const IconComponent = iconMap[service.iconName] || Layers;
            const isSelected = selectedService?.id === service.id;

            return (
              <motion.div
                key={service.id}
                id={`service-card-${service.id}`}
                className={`bg-white p-6 sm:p-8 border rounded-sm transition-all duration-300 relative overflow-hidden flex flex-col justify-between ${
                  isSelected 
                    ? 'border-brand-gold bg-brand-cream/40 shadow-xl' 
                    : 'border-slate-200 hover:border-brand-gold/50 hover:shadow-lg'
                }`}
                onMouseEnter={() => setHoveredIndex(index)}
                onMouseLeave={() => setHoveredIndex(null)}
              >
                {/* Micro gold corner accent on hover */}
                <div 
                  className={`absolute top-0 right-0 w-8 h-8 bg-brand-gold/10 rounded-bl-full transform transition-all duration-300 origin-top-right ${
                    hoveredIndex === index ? 'scale-150' : 'scale-100'
                  }`} 
                />

                <div className="space-y-6">
                  {/* Icon & Title */}
                  <div className="flex items-center space-x-4">
                    <div className="bg-brand-blue p-3.5 rounded text-brand-gold">
                      <IconComponent className="h-6 w-6" />
                    </div>
                    <div>
                      <h3 className="font-display text-xl sm:text-2xl font-bold text-brand-blue group-hover:text-brand-gold">
                        {service.title}
                      </h3>
                      <span className="font-mono text-[9px] text-brand-gold tracking-widest uppercase font-semibold">
                        {service.id === 'party-wall-disputes' ? 'Section 10 Resolution' : service.id === 'boundary-walls' ? 'Section 1 & 2 Repairs' : 'Statutory Appointed Roles'}
                      </span>
                    </div>
                  </div>

                  {/* Short Description */}
                  <p className="font-sans text-sm text-slate-600 leading-relaxed font-light">
                    {service.shortDesc}
                  </p>

                  {/* Highlights Bullet points */}
                  <ul className="space-y-2.5 pt-2 border-t border-slate-100">
                    {service.keyPoints.slice(0, 3).map((pt, i) => (
                      <li key={i} className="flex items-start space-x-2 text-xs text-slate-500 font-sans">
                        <CheckCircle className="h-3.5 w-3.5 text-brand-gold mt-0.5 flex-shrink-0" />
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Card CTA Actions */}
                <div className="flex items-center justify-between mt-8 pt-4 border-t border-slate-100">
                  <a
                    id={`service-learn-more-${service.id}`}
                    href={service.url}
                    className="inline-flex items-center space-x-1.5 font-sans text-xs font-semibold uppercase tracking-wider text-brand-gold hover:text-brand-gold-dark transition-colors"
                  >
                    <span>Read Full Guide</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>

                  <button
                    id={`service-toggle-details-${service.id}`}
                    onClick={() => toggleServiceExpand(service)}
                    className="inline-flex items-center space-x-1 font-mono text-[11px] text-brand-blue hover:text-brand-gold transition-colors font-medium px-2.5 py-1 rounded bg-brand-slate/50 border border-slate-200 cursor-pointer"
                  >
                    <span>{isSelected ? 'Hide Details' : 'View Details'}</span>
                    {isSelected ? <ChevronUp className="h-3.5 w-3.5" /> : <ChevronDown className="h-3.5 w-3.5" />}
                  </button>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Dynamic Detail Viewer (Accordion Content) */}
        <AnimatePresence>
          {selectedService && (
            <motion.div
              id="service-detail-container"
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3 }}
              className="bg-brand-blue text-white rounded-sm border border-brand-gold/40 shadow-2xl p-6 sm:p-10 mb-12 overflow-hidden"
            >
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                
                {/* Left col info */}
                <div className="lg:col-span-7 space-y-6">
                  <span className="font-mono text-[10px] text-brand-gold tracking-widest uppercase font-bold block">
                    IN-DEPTH LEGAL & TECHNICAL OVERVIEW
                  </span>
                  <h3 className="font-display text-2xl sm:text-3xl font-bold text-white">
                    {selectedService.title} Statutory Protocol
                  </h3>
                  <p className="font-sans text-sm sm:text-base text-slate-300 leading-relaxed font-light">
                    {selectedService.fullDesc}
                  </p>
                  
                  {/* Detailed points list */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                    {selectedService.keyPoints.map((pt, idx) => (
                      <div key={idx} className="flex items-start space-x-2 text-xs text-slate-200">
                        <CheckCircle className="h-4 w-4 text-brand-gold mt-0.5 flex-shrink-0" />
                        <span>{pt}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Right col checklist / Quick Guidance info */}
                <div className="lg:col-span-5 bg-brand-navy-light p-6 rounded border border-brand-gold/20 space-y-4">
                  <span className="font-mono text-[9px] text-brand-gold tracking-widest uppercase block font-bold">
                    PREVENTING LITIGATION
                  </span>
                  <h4 className="font-sans font-bold text-white text-sm uppercase">Proactive Risk Management</h4>
                  <p className="font-sans text-xs text-slate-400 leading-relaxed">
                    By appointing an expert, you trigger a formal statutory defense. Under the 1996 Act, any damages resulting from structural activities are surveyed and assessed impartially, shielding both properties from subjective claims and hostile civil legal bills.
                  </p>
                  <div className="pt-2">
                    <a
                      href={selectedService.url}
                      className="inline-flex items-center justify-center w-full bg-brand-gold hover:bg-brand-gold-dark text-brand-blue font-sans font-bold text-xs uppercase tracking-widest py-3 rounded-sm transition-all shadow-md"
                    >
                      Access Dedicated Resource Center
                    </a>
                  </div>
                </div>

              </div>
            </motion.div>
          )}
        </AnimatePresence>

      </div>
    </section>
  );
}
