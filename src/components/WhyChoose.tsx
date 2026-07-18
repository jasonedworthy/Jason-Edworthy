import { motion } from 'motion/react';
import { WHY_CHOOSE_US } from '../data';
import { Scale, FileText, Sparkles, Shield, Award, CheckCircle } from 'lucide-react';

const icons = [
  <Award className="h-6 w-6 text-brand-gold" />,
  <Scale className="h-6 w-6 text-brand-gold" />,
  <FileText className="h-6 w-6 text-brand-gold" />,
  <Shield className="h-6 w-6 text-brand-gold" />
];

export default function WhyChoose() {
  return (
    <section id="why-choose-section" className="py-24 bg-brand-blue text-white relative overflow-hidden">
      {/* Visual Accents */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-brand-navy-light/40 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-brand-navy-light/40 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
          
          {/* Left Block - Statement */}
          <div className="lg:col-span-5 space-y-6">
            <span className="font-mono text-xs font-bold uppercase tracking-widest text-brand-gold">
              STATUTORY EXCELLENCE
            </span>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight leading-tight">
              Rigorous, Unbiased Safeguarding for Your Property
            </h2>
            <div className="h-0.5 w-16 bg-brand-gold my-4" />
            <p className="font-sans text-slate-300 font-light leading-relaxed text-sm sm:text-base">
              The Party Wall etc. Act 1996 is a specialized, intricate statutory code. Navigating it requires surveyors who combine extensive forensic knowledge of building structural dynamics with a precise, quasi-judicial application of case law. 
            </p>
            <p className="font-sans text-slate-300 font-light leading-relaxed text-sm">
              Whether you are safeguarding a Georgian terraced townhouse in Kensington or organizing an extensive commercial basement excavation, our primary mission is to defuse technical frictions proactively and maintain statutory integrity.
            </p>

            <div className="pt-4 space-y-3.5">
              <div className="flex items-center space-x-3">
                <CheckCircle className="h-5 w-5 text-brand-gold flex-shrink-0" />
                <span className="font-sans text-xs sm:text-sm font-semibold text-white">RPSA & Faculty of Party Wall Surveyors Membership</span>
              </div>
              <div className="flex items-center space-x-3">
                <CheckCircle className="h-5 w-5 text-brand-gold flex-shrink-0" />
                <span className="font-sans text-xs sm:text-sm font-semibold text-white">Full Indemnity Insurance of £2,000,000</span>
              </div>
              <div className="flex items-center space-x-3">
                <CheckCircle className="h-5 w-5 text-brand-gold flex-shrink-0" />
                <span className="font-sans text-xs sm:text-sm font-semibold text-white">Over 1,500+ statutory awards successfully co-signed</span>
              </div>
            </div>
          </div>

          {/* Right Block - Features Grid */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-8">
            {WHY_CHOOSE_US.map((item, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="bg-brand-navy-light/60 border border-slate-700/60 p-6 rounded-sm relative overflow-hidden group hover:border-brand-gold/40 transition-colors"
              >
                {/* Subtle top bar decorative */}
                <div className="absolute top-0 left-0 w-0 h-[2px] bg-brand-gold group-hover:w-full transition-all duration-300" />
                
                <div className="space-y-4">
                  <div className="bg-brand-blue/90 border border-brand-gold/20 p-3 w-fit rounded-sm">
                    {icons[idx]}
                  </div>
                  <h3 className="font-display text-lg sm:text-xl font-bold text-white">
                    {item.title}
                  </h3>
                  <p className="font-sans text-xs sm:text-sm text-slate-300 leading-relaxed font-light">
                    {item.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>

        </div>

      </div>
    </section>
  );
}
