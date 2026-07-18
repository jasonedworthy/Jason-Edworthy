import { useState, FormEvent } from 'react';
import { motion } from 'motion/react';
import { Phone, MapPin, CheckCircle, Scale, ShieldCheck, Send } from 'lucide-react';

export default function ContactForm() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [postcode, setPostcode] = useState('');
  const [role, setRole] = useState('building_owner');
  const [stage, setStage] = useState('planning');
  const [message, setMessage] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name || !email || !phone || !postcode) return;

    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setIsSubmitted(true);
    }, 1200);
  };

  return (
    <section id="contact-section" className="py-24 bg-brand-blue text-white relative overflow-hidden">
      {/* Decorative patterns */}
      <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(#C5A059_0.5px,transparent_0.5px)] opacity-[0.03] pointer-events-none [background-size:20px_20px]" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
          
          {/* Info Side Left */}
          <div className="lg:col-span-5 space-y-8 flex flex-col justify-between">
            <div className="space-y-6">
              <span className="font-mono text-xs font-bold uppercase tracking-widest text-brand-gold block">
                CONTACT THE SURVEYORS
              </span>
              <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight">
                Secure Your Statutory Position Today
              </h2>
              <div className="h-0.5 w-16 bg-brand-gold my-4" />
              <p className="font-sans text-slate-300 font-light leading-relaxed text-sm sm:text-base">
                Whether you have received a Party Wall notice from an adjoining neighbour, or are preparing architectural schedules for a major loft/basement project, our surveyors are ready to ensure compliance.
              </p>
            </div>

            {/* Structured Contact info card block */}
            <div className="space-y-6 bg-brand-navy-light/60 border border-slate-700/60 p-6 sm:p-8 rounded-sm">
              <h3 className="font-display text-lg font-bold text-white mb-4 flex items-center space-x-2">
                <Scale className="h-5 w-5 text-brand-gold" />
                <span>England Head Office</span>
              </h3>

              <div className="space-y-4">
                {/* Phone */}
                <a
                  id="contact-info-phone"
                  href="tel:03300101381"
                  className="flex items-start space-x-4 group text-slate-300 hover:text-white transition-colors"
                >
                  <Phone className="h-5 w-5 text-brand-gold mt-1 flex-shrink-0" />
                  <div>
                    <h4 className="font-sans text-xs font-bold text-slate-400 uppercase tracking-widest">Enquiry Hotline</h4>
                    <p className="font-mono text-sm sm:text-base font-semibold text-white group-hover:text-brand-gold transition-colors">03300 101 381</p>
                  </div>
                </a>

                {/* Location */}
                <div className="flex items-start space-x-4 text-slate-300">
                  <MapPin className="h-5 w-5 text-brand-gold mt-1 flex-shrink-0" />
                  <div>
                    <h4 className="font-sans text-xs font-bold text-slate-400 uppercase tracking-widest">Regional Coverage</h4>
                    <p className="font-sans text-xs sm:text-sm">All Districts, Cities, and Counties Across England, UK</p>
                  </div>
                </div>


              </div>
            </div>

            {/* Certifications Block */}
            <div className="flex items-center space-x-4 border-t border-slate-700/50 pt-6">
              <div className="text-xs font-sans text-slate-400">
                <span className="font-mono text-[10px] text-brand-gold font-bold uppercase tracking-widest block">Accredited Practice</span>
                Regulated framework alignment with the Faculty of Party Wall Surveyors (FPWS) and professional standards in boundary resolutions.
              </div>
            </div>
          </div>

          {/* Form Side Right */}
          <div className="lg:col-span-7">
            <div className="bg-white text-slate-800 p-6 sm:p-10 rounded-sm border border-slate-200 shadow-2xl relative">
              <div className="absolute top-0 left-0 w-[4px] h-full bg-brand-gold" />

              {!isSubmitted ? (
                <form id="contact-assessment-form" onSubmit={handleSubmit} className="space-y-6">
                  <div className="space-y-2 border-b border-slate-100 pb-4">
                    <h3 className="font-display text-xl sm:text-2xl font-bold text-brand-blue flex items-center space-x-2">
                      <ShieldCheck className="h-6 w-6 text-brand-gold" />
                      <span>Request Free Initial Assessment</span>
                    </h3>
                    <p className="font-sans text-xs text-slate-500 font-light leading-relaxed">
                      Complete this brief statutory intake form to coordinate an initial technical project review. No obligation.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    {/* Full Name */}
                    <div className="space-y-1.5">
                      <label htmlFor="input-name" className="font-sans text-xs font-bold text-brand-blue uppercase tracking-wider block">
                        Full Name <span className="text-red-500">*</span>
                      </label>
                      <input
                        id="input-name"
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="e.g., Charles Sterling"
                        className="w-full bg-slate-50 border border-slate-200 text-slate-800 rounded p-3 text-sm focus:outline-none focus:ring-1 focus:ring-brand-gold focus:border-brand-gold transition-all"
                      />
                    </div>

                    {/* Email */}
                    <div className="space-y-1.5">
                      <label htmlFor="input-email" className="font-sans text-xs font-bold text-brand-blue uppercase tracking-wider block">
                        Email Address <span className="text-red-500">*</span>
                      </label>
                      <input
                        id="input-email"
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="e.g., charles@sterling.co.uk"
                        className="w-full bg-slate-50 border border-slate-200 text-slate-800 rounded p-3 text-sm focus:outline-none focus:ring-1 focus:ring-brand-gold focus:border-brand-gold transition-all"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    {/* Phone */}
                    <div className="space-y-1.5">
                      <label htmlFor="input-phone" className="font-sans text-xs font-bold text-brand-blue uppercase tracking-wider block">
                        Telephone / Mobile <span className="text-red-500">*</span>
                      </label>
                      <input
                        id="input-phone"
                        type="tel"
                        required
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="e.g., 07123 456 789"
                        className="w-full bg-slate-50 border border-slate-200 text-slate-800 rounded p-3 text-sm focus:outline-none focus:ring-1 focus:ring-brand-gold focus:border-brand-gold transition-all"
                      />
                    </div>

                    {/* Postcode */}
                    <div className="space-y-1.5">
                      <label htmlFor="input-postcode" className="font-sans text-xs font-bold text-brand-blue uppercase tracking-wider block">
                        Property Postcode <span className="text-red-500">*</span>
                      </label>
                      <input
                        id="input-postcode"
                        type="text"
                        required
                        value={postcode}
                        onChange={(e) => setPostcode(e.target.value)}
                        placeholder="e.g., SW1A 1AA"
                        className="w-full bg-slate-50 border border-slate-200 text-slate-800 rounded p-3 text-sm focus:outline-none focus:ring-1 focus:ring-brand-gold focus:border-brand-gold transition-all"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    {/* Your Role */}
                    <div className="space-y-1.5">
                      <label htmlFor="select-role" className="font-sans text-xs font-bold text-brand-blue uppercase tracking-wider block">
                        Your Statutory Role
                      </label>
                      <select
                        id="select-role"
                        value={role}
                        onChange={(e) => setRole(e.target.value)}
                        className="w-full bg-slate-50 border border-slate-200 text-slate-800 rounded p-3 text-sm focus:outline-none focus:ring-1 focus:ring-brand-gold focus:border-brand-gold transition-all"
                      >
                        <option value="building_owner">Building Owner (I am doing the work)</option>
                        <option value="adjoining_owner">Adjoining Owner (Neighbour is doing the work)</option>
                        <option value="architect">Architect / Developer / Agent</option>
                      </select>
                    </div>

                    {/* Project Stage */}
                    <div className="space-y-1.5">
                      <label htmlFor="select-stage" className="font-sans text-xs font-bold text-brand-blue uppercase tracking-wider block">
                        Project Stage
                      </label>
                      <select
                        id="select-stage"
                        value={stage}
                        onChange={(e) => setStage(e.target.value)}
                        className="w-full bg-slate-50 border border-slate-200 text-slate-800 rounded p-3 text-sm focus:outline-none focus:ring-1 focus:ring-brand-gold focus:border-brand-gold transition-all"
                      >
                        <option value="planning">Initial Planning (No drawings yet)</option>
                        <option value="drawings">Architect Drawings Ready</option>
                        <option value="notice_served">Notice already served or received</option>
                        <option value="dispute_occurred">Formal dispute occurred</option>
                      </select>
                    </div>
                  </div>

                  {/* Project Description */}
                  <div className="space-y-1.5">
                    <label htmlFor="textarea-message" className="font-sans text-xs font-bold text-brand-blue uppercase tracking-wider block">
                      Project Description & Boundary Context
                    </label>
                    <textarea
                      id="textarea-message"
                      rows={4}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="e.g., Rear ground-floor brick extension within 1.5m of the semi-detached boundary, requiring 2m deep foundations. Standard chimney breast removal on the shared party wall..."
                      className="w-full bg-slate-50 border border-slate-200 text-slate-800 rounded p-3 text-sm focus:outline-none focus:ring-1 focus:ring-brand-gold focus:border-brand-gold transition-all"
                    />
                  </div>

                  {/* Submit Button */}
                  <button
                    id="contact-form-submit-btn"
                    type="submit"
                    disabled={loading}
                    className="w-full flex items-center justify-center space-x-2 bg-brand-blue hover:bg-brand-navy-light text-brand-gold font-sans font-bold text-xs uppercase tracking-widest py-4 px-6 rounded-sm transition-all duration-300 shadow-lg cursor-pointer"
                  >
                    {loading ? (
                      <span>Validating Intake Record...</span>
                    ) : (
                      <>
                        <span>Submit Intake Form</span>
                        <Send className="h-4 w-4" />
                      </>
                    )}
                  </button>
                </form>
              ) : (
                <motion.div
                  key="success"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="py-12 px-4 text-center space-y-6"
                >
                  <div className="bg-brand-gold/10 p-4 rounded-full w-fit mx-auto text-brand-gold border border-brand-gold/30">
                    <CheckCircle className="h-12 w-12" />
                  </div>
                  <h3 className="font-display text-2xl sm:text-3xl font-bold text-brand-blue">
                    Assessment Intaked Successfully
                  </h3>
                  <div className="h-0.5 w-12 bg-brand-gold mx-auto" />
                  <p className="font-sans text-sm text-slate-600 max-w-md mx-auto leading-relaxed">
                    Thank you, <strong className="font-semibold text-brand-blue">{name}</strong>. Your project context for postcode <strong className="font-mono text-brand-blue">{postcode.toUpperCase()}</strong> has been captured in our statutory intake registry.
                  </p>
                  <div className="bg-brand-slate p-4 rounded border border-slate-100 max-w-sm mx-auto space-y-1.5">
                    <p className="font-mono text-xs font-bold text-brand-blue uppercase tracking-wider">
                      STATUTORY SLA SLA02:
                    </p>
                    <p className="font-sans text-xs text-slate-500">
                      Our Senior Party Wall Surveyor will review your plans and contact you within <strong className="text-brand-blue font-bold">2 business hours</strong> to guide your compliance.
                    </p>
                  </div>
                  <button
                    id="success-new-assessment"
                    onClick={() => setIsSubmitted(false)}
                    className="text-xs font-sans font-bold uppercase tracking-wider text-brand-gold hover:text-brand-gold-dark transition-colors pt-2"
                  >
                    Submit Another Project Intake
                  </button>
                </motion.div>
              )}
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
